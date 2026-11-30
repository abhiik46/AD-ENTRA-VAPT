"""Report every distinct public HTTP(S) URL in published Markdown and HTML.
A blocked request is unknown, not a broken link. Never send repository credentials.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit, urldefrag, unquote
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import collections
import json
import re
import socket

sources = collections.defaultdict(set)
for p in Path('.').rglob('*'):
    if p.suffix.lower() not in {'.md', '.html'} or any(part in {'.git','node_modules'} for part in p.parts):
        continue
    for raw in re.findall(r'https?://[^\s<>"\\\]\)]+', p.read_text(encoding='utf-8')):
        url = urldefrag(raw.rstrip('.,;:'))[0].replace('&amp;', '&')
        try:
            parts = urlsplit(url)
        except ValueError:
            continue
        host = parts.hostname or ''
        if not host or '.' not in host or host.endswith(('.test','.local','.example','.invalid','.localhost')) or host in {'example.com','example.org','example.net','localhost'}:
            continue
        if parts.username or parts.password:
            continue
        # No private/local targets; public DNS resolution is required.
        sources[url].add(str(p))

def check(url):
    import ipaddress
    prefix = 'https://github.com/abhiik46/AD-ENTRA-VAPT/blob/main/'
    if url.startswith(prefix):
        relative = unquote(urlsplit(url).path.split('/blob/main/',1)[1])
        if not relative:
            return {'url':url,'status':'generated-prefix','sources':sorted(sources[url])}
        candidate = Path(relative)
        ok = candidate.is_file() and Path.cwd().resolve() in candidate.resolve().parents
        return {'url':url,'status':'local-target-verified' if ok else 'review','detail':'Verified in checked-out commit, not HTTP hosting','sources':sorted(sources[url])}
    try:
        host = urlsplit(url).hostname
        if not all(ipaddress.ip_address(a[4][0]).is_global for a in socket.getaddrinfo(host, None)):
            return {'url':url,'status':'skipped-nonpublic','sources':sorted(sources[url])}
    except Exception as e:
        return {'url':url,'status':'unknown','detail':type(e).__name__,'sources':sorted(sources[url])}
    result = {'url':url,'sources':sorted(sources[url])}
    try:
        # HEAD avoids downloading full documents. GET fallback handles servers rejecting HEAD.
        for method in ('HEAD','GET'):
            try:
                req = Request(url, method=method, headers={'User-Agent':'AD-Entra-Academy-LinkCheck/1.0'})
                with urlopen(req, timeout=10) as resp:
                    result.update(status='reachable',http=resp.status,final_url=resp.geturl())
                    return result
            except HTTPError as e:
                if method == 'HEAD':
                    continue
                result.update(status='review' if e.code in (404,410) else 'unknown',http=e.code)
                return result
    except Exception as e:
        result.update(status='unknown',detail=type(e).__name__)
    return result

with ThreadPoolExecutor(max_workers=8) as pool:
    rows = list(pool.map(check, sorted(sources)))
counts = dict(collections.Counter(r['status'] for r in rows))
Path('external-link-report.json').write_text(json.dumps({'counts':counts,'links':rows},indent=2),encoding='utf-8')
print('Unique URLs:',len(rows), 'Results:',counts)
for row in rows:
    if row['status'] in {'review','unknown'}:
        print(row['status'], row['url'], row.get('http',row.get('detail','')))
print('Report includes source files; reachable is HTTP status only, not claim-level validation.')
