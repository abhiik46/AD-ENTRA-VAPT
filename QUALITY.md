# Quality and release gates

| Gate | Evidence |
|---|---|
| Local links, graph data, article fields and default layouts | `scripts/check_graph.cjs` and `scripts/check_links.py` |
| Chromium, Firefox, WebKit interaction | `scripts/check_browser.cjs`, three-engine CI matrix; check actual run |
| Offline PKI experiment | `scripts/check_pki_lab.py`: 5/5 checks passed on OpenSSL 3.5.5 / Python 3.13.5, 2026-11-30 |
| Synthetic CA audit and Entra policy evidence exercises | `scripts/check_identity_evidence.py`: both passed on Python 3.13.5, 2026-11-30 |
| External reference reachability | `scripts/check_external_links.py`: reports reachable, locally verified repository targets, generated prefixes, review and unknown URLs in workflow artifact; HTTP status is not technical validation |
| Enterprise simulator | `scripts/check_simulator.cjs` checks inventory, evidence gating, response retry, unresolved-case closure guard and 11 certificate/Conditional Access model assertions. Browser tests cover assessment, persistence, inventory and reporting. Synthetic data only. |
| Windows domain / AD CS / Entra tenant execution | Not independently executed; eight authored lab exercises remain unverified |
| Technical source integrity | Prefer vendor advisories, current product documentation and original research; record versions and applicability |
| Data hygiene | Synthetic examples only; no customer data, credentials, tokens or real identity exports |

[Workflow results](https://github.com/abhiik46/AD-ENTRA-VAPT/actions) are the authority for CI and deployment status. Never convert a missing or blocked observation into a passing test. Playwright WebKit on Linux is not equivalent to physical iOS Safari testing. No claim of universal coverage or a perfect score.

## Reference maintenance

A 2026-11-30 audit of 313 URL strings found 302 reachable, ten unavailable/unknown and one HTTP 404. The AD DS overview URL was corrected to the canonical Microsoft Learn page. Nine GitHub HTTP 503 results involved the academy itself (including a generated URL prefix); the checker now verifies concrete academy file targets against the checked-out commit instead of treating temporary hosting errors as missing files. The Australian government guidance page was independently retrieved during source review, but the CI timeout remains a reachability uncertainty until a later check succeeds. These counts describe that audit, not all subsequent commits.
