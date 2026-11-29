# Uploaded graph source review — 2026-11-30

## Structural audit
The supplied JSON is a taxonomy graph with 129 nodes (7 phases, 69 techniques, 49 tools, 4 CVE entries) and 226 relationships. The links consist of 6 phase sequence links, 69 category memberships, 147 tool associations and 4 CVE associations. No duplicate IDs, duplicate typed links, dangling endpoints or isolated nodes were found. All 69 technique prerequisite fields and all 129 extra fields are empty. One technique lacks a MITRE reference. These are structural counts, not independent validation of the source's claims.

## Design and content gaps addressed
| Gap | Improvement |
|---|---|
| No evidence status | Per-concept status and private browser-local notes |
| Mixed relationship meaning | Explicit architectural and control-context labels; no claim that a tool association proves an access path |
| Incomplete collection context | Asset inventory, evidence completeness and audit coverage modules |
| Credential protection | Endpoint credential protection, managed service identities, local administrator rotation, protected database and backup access |
| PKI lifecycle | CA audit, posture assessment, key custody, revocation, version-aware patch validation |
| Hybrid governance | Device identity, risk policies, phishing-resistant authentication, workload policies, consent, PIM, external collaboration, emergency access |
| Recovery and response | Forest recovery acceptance, identity-change integrity, incident scope and confidence |
| Learning portability | Standalone HTML and JSON export of personal review notes |

## Validation rules
1. A graph relationship is not a confirmed exposure.
2. Record source, scope, collection date, relevant version, owner and evidence confidence.
3. Missing evidence is unknown, not pass.
4. Validate applicable vendor guidance and update status before concluding that a CVE affects a system.
5. Audit events require the relevant audit configuration and collection; an event or missing event alone does not establish compromise.
6. Keep production data, credentials, tokens, client evidence and secrets out of the public repository and personal browser notes.

## References checked
- [Microsoft certificate security posture assessment](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)
- [Microsoft Windows event collection](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [Microsoft forest recovery planning](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan)
- [Microsoft workload identity Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Microsoft risk policies](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies)
- [Microsoft Windows LAPS policy](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings)
- [Microsoft Certighost advisory discussion](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861)

## Scope and limitations
The revised graph is an independently authored defensive learning explorer with 56 nodes and 82 conceptual relationships, rather than a copy of the uploaded 129-node graph. Original operational exploitation instructions and tool chains are not redistributed. Not every source technique or CVE claim has been independently validated. The new material is not a substitute for live assessment or a tested lab result.

[Graph Studio](ad-graph.html) · [Technical reference](AD-GRAPH.md)
