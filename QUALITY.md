# Quality and release gates

| Gate | Evidence |
|---|---|
| Local links, graph data, article fields and default layouts | `scripts/check_graph.cjs` and `scripts/check_links.py` |
| Chromium, Firefox, WebKit interaction | `scripts/check_browser.cjs`, three-engine CI matrix; check actual run |
| Offline PKI experiment | `scripts/check_pki_lab.py`: 5/5 checks passed on OpenSSL 3.5.5 / Python 3.13.5, 2026-11-30 |
| Synthetic CA audit and Entra policy evidence exercises | `scripts/check_identity_evidence.py`: both passed on Python 3.13.5, 2026-11-30 |
| External reference reachability | `scripts/check_external_links.py`: reports reachable, review and unknown URLs in workflow artifact; HTTP status is not technical validation |
| Windows domain / AD CS / Entra tenant execution | Not independently executed; eight authored lab exercises remain unverified |
| Technical source integrity | Prefer vendor advisories, current product documentation and original research; record versions and applicability |
| Data hygiene | Synthetic examples only; no customer data, credentials, tokens or real identity exports |

[Workflow results](https://github.com/abhiik46/AD-ENTRA-VAPT/actions) are the authority for CI and deployment status. Never convert a missing or blocked observation into a passing test. Playwright WebKit on Linux is not equivalent to physical iOS Safari testing. No claim of universal coverage or a perfect score.
