# Identity assessment fieldbook
For each control record scope, expected state, observed state, evidence, affected assets, impact, owner, remediation and retest.
| Control | Evidence | Remediation |
|---|---|---|
| Privileged group membership | Approved membership export | Remove unjustified access |
| Dormant accounts | Last activity and owner confirmation | Disable after approval |
| Service accounts | SPN and ownership inventory | Managed service accounts where supported |
| Kerberos policy | Effective domain policy | Review lifetime and encryption settings |
| NTLM | Audit logs and dependencies | Phase out legacy authentication |
| LDAP | Signing and channel binding settings | Enforce after compatibility testing |
| SMB | Signing configuration | Require signing where supported |
| GPO | Delegation and change history | Restrict edit permissions |
| AD CS | Template permissions, EKUs, issuance controls | Least privilege and appropriate approval |
| Trusts | Trust inventory and business purpose | Remove obsolete trusts |
| Entra roles | Role assignments | Least privilege and PIM |
| MFA | Registration and policy coverage | Phishing-resistant methods |
| Conditional Access | Policy export and exclusions | Test in report-only mode |
| Apps | Consent grants and owners | Remove unnecessary grants |
| Workload identities | Credential expiry and ownership | Prefer managed identities |
| Guests | Access review records | Remove stale access |
| Hybrid sync | Scope and privileged dependencies | Protect synchronization infrastructure |
| Logging | Retention and sample events | Centralize and monitor |
## Detection exercises
Use synthetic or normal lab activity. Review Windows events 4624/4625 (logons), 4768/4769 (Kerberos), 4728/4732 (group changes), 5136 (directory changes where auditing is configured). Correlate account, host, timestamp and change ticket. In Entra review sign-in and audit logs, role changes and consent events. A single event is not proof of compromise.
## Reporting
Separate observed configuration from inferred attack paths. Prioritize by privilege, reachability, business impact and compensating controls. Retest after approved changes.
