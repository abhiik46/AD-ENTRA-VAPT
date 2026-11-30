"""Offline PKI lab: generated disposable certificates; no network or real identity data."""
import subprocess
import tempfile
from pathlib import Path


def run(*args, expected=0):
    p = subprocess.run(['openssl', *args], capture_output=True, text=True)
    assert (p.returncode == 0) == (expected == 0), (args, p.returncode, p.stderr)
    return p.stdout + p.stderr


print(run('version').strip())
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    def make_ca(name):
        key, cert = str(root / (name + '.key')), str(root / (name + '.pem'))
        run('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=' + name,
            '-addext', 'basicConstraints=critical,CA:TRUE', '-addext', 'keyUsage=critical,keyCertSign,cRLSign', '-keyout', key, '-out', cert)
        return key, cert
    key, ca = make_ca('Academy Lab Root')
    _, other = make_ca('Unrelated Lab Root')
    leafkey, csr, leaf = map(lambda x: str(root / x), ['leaf.key', 'leaf.csr', 'leaf.pem'])
    ext = root / 'leaf.ext'
    ext.write_text('basicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature,keyEncipherment\nextendedKeyUsage=serverAuth\nsubjectAltName=DNS:service.example.test\n')
    run('req', '-new', '-newkey', 'rsa:2048', '-nodes', '-subj', '/CN=service.example.test', '-keyout', leafkey, '-out', csr)
    run('x509', '-req', '-in', csr, '-CA', ca, '-CAkey', key, '-CAcreateserial', '-days', '1', '-extfile', str(ext), '-out', leaf)
    tests = [
        ('Trusted issuer + expected hostname', ('verify','-CAfile',ca,'-purpose','sslserver','-verify_hostname','service.example.test',leaf), 0),
        ('Wrong hostname rejected', ('verify','-CAfile',ca,'-verify_hostname','other.example.test',leaf), 1),
        ('Unrelated CA rejected', ('verify','-CAfile',other,leaf), 1),
        ('Server-only certificate rejected for client purpose', ('verify','-CAfile',ca,'-purpose','sslclient',leaf), 1),
    ]
    for title, args, expected in tests:
        run(*args, expected=expected)
        print('PASS:', title)
    output = run('x509','-in',leaf,'-noout','-ext','subjectAltName,extendedKeyUsage')
    assert 'DNS:service.example.test' in output and 'TLS Web Server Authentication' in output
    print('PASS: expected SAN and EKU metadata')
print('5/5 checks passed; temporary certificate and key files removed.')
