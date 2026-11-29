# ITDR detection & evidence cheatsheet

Windows and Entra audit events, correlation, false-positive handling.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Evidence map

4624 and 4625 describe successful and failed logons; 4768 and 4769 relate to Kerberos ticket requests; 4728, 4732 and 4756 describe additions to security-enabled global, local and universal groups respectively; 5136 records directory object changes under appropriate audit configuration. CA request and issuance events include 4886 and 4887. Event availability depends on collection and auditing.

## Read-only reference

Review only authorized test event logs; this example limits collection size and duration.

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625,4728,4732,4756,5136; StartTime=(Get-Date).AddHours(-2)} -MaxEvents 50
```

## Cloud evidence

Sign-in logs record authentication activity and audit logs record changes. Service principal sign-ins are distinct from user sign-ins. Correlate actor, target, tenant, UTC time, result and approval context. Retention and access depend on licenses and export configuration.

## Lab and expected evidence

Use synthetic rows for an approved group change and unrelated failed sign-in. Build a timeline, identify missing context and write a benign explanation plus escalation criteria. Do not classify compromise solely from one event or a scanner alert.

## Self-check

What does missing telemetry mean? It is a visibility limitation; it does not establish absence of malicious activity.

## References
- [Audit certification services](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-certification-services)
- [Entra audit activities](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities)
