# Identity exposure management playbook

Enterprise prioritization, evidence quality, controls and retest.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Workflow

Define scope and ownership; inventory controls; validate configuration findings; prioritize using business criticality, effective permissions, exposure and compensating controls; agree on remediation; collect retest evidence. Keep vulnerability severity separate from business priority.

## Finding template

Record ID, control, asset, observed state, expected state, evidence date, confidence, impact, owner, due date, remediation, rollback, retest and residual risk. Missing evidence is unknown, not compliant. Graph edges are hypotheses until validated.

## LAPS and privileged access

Windows LAPS manages local administrator password rotation and backup according to policy. Assess coverage, policy source, authorized readers and rotation evidence without retrieving passwords. Review privileged groups and role assignments for business justification and expiry.

## Lab and expected evidence

Build a synthetic backlog with an obsolete privileged membership, missing audit coverage and a certificate expiry issue. Assign priority, owner and verification criteria for each. Explain why a scanner score alone is insufficient, and distinguish an approved exception from a closure.

## Self-check

When can you close a finding? After approved remediation and independent evidence that the required control is effective, or under a documented risk-acceptance workflow.

## References
- [Windows LAPS policy](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings)
- [LAPS troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/windows-laps-troubleshooting-guidance)
