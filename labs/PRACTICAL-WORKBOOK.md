# Practical identity security lab workbook

Eight Windows/Entra hands-on or tabletop exercises plus three independently executed offline exercises with prerequisites, reproducible steps, expected observations, troubleshooting and grading criteria. All exercises are authored; execution on Windows and Entra has not been independently verified. Use only isolated, explicitly authorized environments. Time estimates are planning estimates.

## LAB-01 — Build and validate a small AD forest

**AD DS · Beginner · approx. 90 minutes**

**Goal:** Establish a known-good identity environment before assessing it.

**Prerequisites:** 32 GB host; supported hypervisor; licensed/evaluation Windows Server and Windows client; private virtual switch; test domain corp.example.test.

### Procedure
1. Allocate DC01 4 GB and CLIENT01 6 GB as a starting estimate; reserve resources for the host. Disable bridged networking; use a temporary controlled update connection only if required. Configure a private subnet and verify no inbound internet reachability.
2. Install AD DS and DNS on DC01 using Server Manager, promote it to a new forest, reboot and create a non-admin test user and a test OU. Configure the client to use DC01 for DNS and join it using an authorized lab administrator.
3. Sign in to CLIENT01 with the test user; run the diagnostic commands below in the appropriate lab context. Capture the expected domain, SRV record and clock source.
4. Take a baseline snapshot of the isolated lab when healthy; use supported AD backup/recovery procedures rather than relying on snapshots for production recovery.

### Diagnostic commands

```powershell
Get-ADDomain
Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.corp.example.test
w32tm /query /status
whoami
```

### Expected observations
Domain matches corp.example.test; SRV response identifies DC01; client logon succeeds as the ordinary test user.

### Troubleshooting
If joining fails, verify DNS points to the DC (not a public resolver), Windows edition supports domain join, clock and subnet are correct, and the joining account is authorized. Run AD commands on DC01 or a management system with RSAT.

### Completion criteria
Record topology, DC build, domain and client join evidence; demonstrate a normal standard-user logon and no public exposure.

### References
- [GOAD documentation](https://orange-cyberdefense.github.io/GOAD/)
- [Windows Server security learning path](https://learn.microsoft.com/en-us/training/paths/secure-windows-server-infrastructure/)

---

## LAB-02 — Group Policy and effective access validation

**AD DS · Beginner · approx. 60 minutes**

**Goal:** Understand administrative intent versus actual applied policy.

**Prerequisites:** LAB-01; Group Policy Management Console; ordinary test user and a test OU.

### Procedure
1. Create a harmless GPO that configures a desktop preference or an approved benign user setting in the test OU only.
2. Record the GPO link, security filtering and test-user OU placement. Sign in as that user and inspect resultant policy.
3. Compare policy intent with the actual client setting. Record the GPO name, expected setting, observed setting and any differences.
4. Remove the test link after collecting evidence, then verify ordinary client operation.

### Diagnostic commands

```powershell
gpresult /r
gpresult /h "$env:TEMP\lab-gpo.html"
```

### Expected observations
The test GPO appears under applied user GPOs and the setting is consistent with scope, subject to processing and refresh.

### Troubleshooting
Check user/computer scope, policy link enabled state, replication, security filtering and whether the session has refreshed. An HTML report can contain account names; keep it local.

### Completion criteria
Produce one before/after policy observation and demonstrate that unrelated OUs were not affected.

### References
- [Microsoft Security Compliance Toolkit](https://learn.microsoft.com/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10)

---

## LAB-03 — LDAP signing and SMB integrity baseline

**AD DS · Intermediate · approx. 75 minutes**

**Goal:** Distinguish protocol security from network connectivity and document effective settings.

**Prerequisites:** LAB-01; authorized GPO read access; client/server version inventory.

### Procedure
1. Record Windows build and identify the applicable baseline. Inspect LDAP server signing and channel-binding policy in Group Policy Management or approved resultant-policy evidence.
2. Review SMB client and server signing configuration in the lab. Compare against organizational requirements and documented OS defaults.
3. Record applications that depend on legacy authentication based on approved inventory and audit data. Plan compatibility testing before any enforcement change.
4. Write a finding only where actual policy evidence shows a gap; otherwise mark compliant or unknown as appropriate.

### Diagnostic commands

```powershell
Get-SmbClientConfiguration | Select-Object RequireSecuritySignature
Get-SmbServerConfiguration | Select-Object RequireSecuritySignature
Get-ComputerInfo | Select-Object WindowsProductName,OsBuildNumber
```

### Expected observations
Distinct evidence for SMB client/server signing and LDAP policy, annotated with build and scope.

### Troubleshooting
Some commands require the SMB module or elevated access; a missing setting is not proof of a disabled control. Upgraded systems can retain previous policy.

### Completion criteria
Produce an evidence table for LDAP signing, channel binding and SMB signing without changing production policy.

### References
- [LDAP signing overview](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing)
- [LDAP signing configuration](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-signing-in-windows-server)

---

## LAB-04 — AD CS certificate lifecycle and template review

**AD DS · Intermediate · approx. 90 minutes**

**Goal:** Understand certificate issuance, trust, policy and audit evidence.

**Prerequisites:** Dedicated isolated lab CA, authorized template viewer, synthetic public certificate in CER or PEM format.

### Procedure
1. Inspect a public test certificate; document subject, issuer, validity and intended purpose. Explain the difference between public certificate and private key.
2. Inspect the properties of an approved ordinary test template: purpose, issuance approval, enrollment population and template owner. Compare with a fictional business requirement for employee client authentication.
3. Use normal authorized enrollment of an ordinary test certificate if permitted; record issuer and request ID without exporting private material.
4. Review available CA request/issuance events and compare timestamps with enrollment. Record audit or permission limitations. Prepare a proposed remediation and ordinary-enrollment retest.

### Diagnostic commands

```powershell
certutil -dump lab-public.cer
certtmpl.msc
certsrv.msc
```

### Expected observations
A certificate anatomy worksheet, template policy matrix and, if auditing is configured, matching request and issuance records.

### Troubleshooting
Check the certificate file format, template console availability, CA type, publication state, audit settings and approved access. Do not change identity mapping merely to make a lab work.

### Completion criteria
Explain why trusted issuance alone does not establish authentication; provide a documented normal-enrollment retest criterion.

### References
- [Microsoft KB5014754](https://support.microsoft.com/help/5014754)
- [Microsoft CA auditing](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)

---

## LAB-05 — Entra Conditional Access evidence and emergency access

**Entra ID · Intermediate · approx. 60 minutes**

**Goal:** Measure effective coverage rather than counting policies.

**Prerequisites:** Dedicated test tenant; appropriate read role; applicable license or synthetic dataset.

### Procedure
1. Record test tenant and role context; inventory policies, their state, target populations, exclusions and grant requirements from the Entra admin center.
2. Review sign-in log details for a normal test sign-in. Compare the policy result with the intended coverage; distinguish report-only evaluation from enforcement.
3. Inspect the emergency access design against current Microsoft guidance. Document recovery ownership, separate authentication method, monitoring and test schedule; do not create changes in a production tenant.
4. Build a matrix for employees, administrators, guests and emergency accounts. If no suitable license is available, use the synthetic workbook and mark tenant validation unexecuted.

### Expected observations
Policy coverage matrix, actual or simulated sign-in results and an emergency-access review with explicit exceptions.

### Troubleshooting
Check tenant selection, license, role permissions, log availability and whether the policy state is report-only. Do not bypass an access restriction to collect evidence.

### Completion criteria
Explain why an MFA registration count cannot establish enforced MFA coverage; distinguish missing evidence from failed policy.

### References
- [Conditional Access deployment](https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access)
- [Emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Conditional Access logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/how-to-view-applied-conditional-access-policies)

---

## LAB-06 — Application identity and consent governance

**Entra ID · Intermediate · approx. 60 minutes**

**Goal:** Distinguish app identity, permission type, ownership and credential lifecycle.

**Prerequisites:** Dedicated test tenant with an approved test app or fictional app inventory; read access to Enterprise applications.

### Procedure
1. Locate a test application registration and its corresponding enterprise application. Record owner, purpose and whether a service principal exists.
2. Inspect permissions and distinguish delegated from application permissions. Do not grant new privileges as part of the exercise.
3. Compare configured consent to the approved business purpose. Record credential expiry metadata, not credential values. Review consent audit records when available.
4. Propose a least-privilege remediation with an app owner, regression test and rollback. Use dummy records when tenant access is unavailable.

### Expected observations
App identity diagram and a permission/ownership table with verified, failed or unknown evidence.

### Troubleshooting
Check whether you are viewing App registrations or Enterprise applications, verify the tenant and permission role, and distinguish an absent grant from an inaccessible view.

### Completion criteria
Explain why a password reset alone does not necessarily remove app-only access; propose an approved app regression test.

### References
- [User and admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

---

## LAB-07 — Identity incident timeline from synthetic telemetry

**Operations · Intermediate · approx. 45 minutes**

**Goal:** Correlate evidence without confusing an alert with proof of compromise.

**Prerequisites:** No VM required; use fictional records: 09:00 approved test-user logon, 09:04 failed logon from test client, 09:12 approved helpdesk group change, 09:13 directory audit, 09:20 unexplained app consent event.

### Procedure
1. Create columns for UTC time, source, actor, target, outcome, approval reference and confidence. Enter the five records.
2. Associate 4624/4625 with logon events, 4728/4732/4756 with applicable security-group scopes, and 5136 with eligible directory changes. Map the cloud record to Entra audit rather than Windows Security.
3. Mark the approved group change as authorized if the actor and scope match the ticket. Treat the unexplained consent as requiring investigation, not proven compromise.
4. Write an escalation note with known facts, unknowns, ownership and proposed next evidence. Link to the academy incident atlas for context.

### Expected observations
A time-ordered five-row worksheet with evidence quality and a justified escalation decision.

### Troubleshooting
Do not infer causality from adjacent timestamps. If timezone or actor is missing, mark it unknown. A log ID is meaningful only with the correct provider and audit configuration.

### Completion criteria
Correctly separate observed evidence, interpretation and unresolved questions; avoid declaring compromise from one event.

### References
- [Entra audit activity reference](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities)

---

## LAB-08 — Forest recovery and hybrid trust tabletop

**Hybrid · Advanced · approx. 75 minutes**

**Goal:** Plan trustworthy recovery across AD, PKI and Entra without manipulating a real incident.

**Prerequisites:** Fictional two-domain forest, test tenant, documented backup and service dependencies; no production connection.

### Procedure
1. Diagram DCs, backup service, CA, sync service and cloud-only emergency administration. Assign asset owners and mark identity control-plane assets.
2. Assume one DC has an unresolved integrity alert. Record the uncertainty and identify who authorizes escalation. Compare available backup dates and restore-test evidence.
3. Choose a recovery scope only after investigating forest trust and backup validity. Use Microsoft's supported recovery guide; do not treat a VM rollback as a universal remedy.
4. Define success criteria for DNS, directory replication, normal logon, certificate enrollment, sync health and cloud administration. Record recovery time and point objectives.

### Expected observations
Dependency diagram, recovery decision record, prioritized actions and measurable validation criteria.

### Troubleshooting
If known-good backup evidence is missing, explicitly mark recoverability unknown; do not assert recovery success based solely on a backup job status.

### Completion criteria
Explain why DC integrity and tenant recovery require coordinated yet independently protected administration.

### References
- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)
- [Forest recovery planning](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)

---

## LAB-09 — Certificate trust, hostname and purpose (executed offline)

**PKI · Beginner/intermediate · Python 3 + OpenSSL**

**Run:** `python3 scripts/check_pki_lab.py` from the repository root. The script creates two disposable local CAs and one test server certificate in an automatically cleaned temporary directory. It does not contact any network or use any real identity. It tests chain trust, hostname verification and certificate purpose independently. Read the [script](../scripts/check_pki_lab.py) for the exact fixture and assertions.

| Test | Expected | Actual (OpenSSL 3.5.5, Python 3.13.5; 2026-11-30) |
|---|---|---|
| Trusted issuer and correct hostname | Accept | Pass |
| Wrong hostname | Reject | Pass |
| Unrelated root | Reject | Pass |
| Server certificate for client authentication | Reject | Pass |
| SAN and EKU metadata | Match fixture | Pass |

**Interpretation:** A signed certificate is insufficient on its own: chain validation, identity and intended usage are separate. The exercise uses OpenSSL, not AD CS or Windows KDC mapping. It does not validate an ESC finding or establish Windows/Entra behavior. The temporary keys are automatically removed. Re-run after upgrading OpenSSL; do not use real keys.

**Troubleshooting:** Install a supported OpenSSL and Python version, verify both are in PATH, and inspect assertion output. A differing provider or trust policy can change results; report differences rather than bypassing validation.

---

## LAB-10 — CA audit correlation (executed synthetic exercise)

**Run:** `python3 scripts/check_identity_evidence.py`. The fixture includes duplicate forwarded records, two fictional CAs with the same request identifier, and incomplete request/issuance records. Correlate by CA and request ID rather than request ID alone. Distinguish request, issued and denied event types; missing matching events are unresolved evidence, not proof of misuse. The fixture is simplified: actual deduplication needs source channel, event record ID and host identity, and production correlation needs timestamps and schema validation.

**Observed result, 2026-11-30:** PASS — one duplicate removed, two CA records with request ID 7 kept separate, request-only and issuance-only observations preserved. Five assertions passed. This is not a replay of Windows CA logs.

## LAB-11 — Entra policy evidence coverage (executed synthetic exercise)

The fixture contains five required fictional assets: A and C enforced, B report-only, D excluded, E missing evidence. The stated fictional policy requirement covers all five. Calculate verified enforcement independently of evidence coverage; avoid silently excluding the unknown asset.

**Observed result, 2026-11-30:** PASS — two pass, two fail, one unknown; verified enforcement 40%, evidence coverage 80%. Four assertions passed. The simplified fixture is not a Conditional Access policy evaluator and cannot account for interacting policies, exclusions approved by the organization or actual resource behavior.

[Reproducible script](../scripts/check_identity_evidence.py) · [Microsoft CA audit](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Conditional Access policy evaluation](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/how-to-view-applied-conditional-access-policies)
