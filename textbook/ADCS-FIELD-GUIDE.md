# AD CS security field guide
## Foundations
Active Directory Certificate Services (AD CS) provides Microsoft's public key infrastructure. A certificate binds a public key to an identity or purpose under an issuer's policy. A certificate template defines issuance requirements, permitted purposes and enrollment permissions. An enterprise CA uses AD-integrated templates. Authentication depends on certificate trust, validity, intended purpose and identity mapping; issuance alone does not prove account access.

Terminology: CA = certification authority; CSR = certificate signing request; EKU = extended key usage; SAN = subject alternative name; SID = security identifier; PKINIT = Kerberos public-key initial authentication; CRL = certificate revocation list.

## Assessment workflow
1. Obtain written scope including CA servers, directory objects and allowed collection.
2. Record Windows builds, patches, CA types, published templates and authentication endpoints.
3. Use the Certificate Authority and Certificate Templates MMC consoles to inspect approved configuration. On the authorized CA, certutil -getreg CA reads CA registry configuration. Record relevant settings without modifying them.
4. Compare permissions, issuance requirements, intended purposes and mapping controls against business requirements.
5. Correlate findings with current Microsoft guidance and tool version. Do not treat a scanner flag as demonstrated compromise.
6. Obtain owner approval before changes; retest configuration and normal certificate enrollment.

## ESC review matrix
| Category | Security concern | Evidence and remediation |
|---|---|---|
| ESC1 | Requester-controlled identity attributes in authentication templates | Review subject policy, allowed enrollment and approval; constrain identity naming and access |
| ESC2 | Overly broad certificate purposes | Review EKUs; limit to required purposes |
| ESC3 | Enrollment agent privilege | Inventory authorized agents and restrictions; restrict delegated enrollment |
| ESC4 | Excessive template control | Review ownership and ACLs; restrict template administration |
| ESC5 | Excessive control of PKI infrastructure objects | Review AD PKI object and host permissions; protect infrastructure |
| ESC6 | CA-wide alternative-name policy | Review CA policy flags and business justification; remove unsafe overrides |
| ESC7 | Excessive CA administration rights | Review CA security roles; restrict management to authorized PKI administrators |
| ESC8 | Web enrollment authentication protection | Review web enrollment need, HTTPS and Extended Protection; remove unused endpoints |
| ESC9 | Missing certificate security extension | Review template issuance settings and mapping enforcement |
| ESC10 | Weak certificate mapping | Review KDC and Schannel mapping policy against current Microsoft guidance |
| ESC11 | Inadequate RPC enrollment protection | Verify encrypted request requirements |
| ESC12 | CA host and hardware-backed key protection | Review host privilege, HSM policy and vendor updates |
| ESC13 | Issuance policy linked to group membership | Review issuance policy links and group privileges |
| ESC14 | Weak explicit certificate mappings | Review explicit mappings, write permissions and strong mapping requirements |
| ESC15 | Certificate application policy handling flaw | Verify applicable security updates and legacy template exposure |
| ESC16 | CA-wide omission of security extension | Review CA extension policy and mapping requirements |
| ESC17 | Additional category in updated upstream catalog | Consult current upstream documentation before assigning a finding; this guide has not independently validated its definition |

## Practical exercise: template baseline
Use a dedicated lab CA, not a public or production CA. Open certtmpl.msc with authorized read access. Select a standard test template. Record General, Request Handling, Subject Name, Extensions, Issuance Requirements and Security tabs. Compare the settings to a fictional business requirement for standard employee client authentication. Record excessive privileges or purposes as potential findings. Have the lab administrator review any proposed change. Verify that an ordinary authorized user can still enroll normally after remediation. No impersonation or privileged certificates are needed.

## Detection
Where CA auditing and Windows audit policy are enabled, review events 4886 (request received), 4887 (issued), 4888 (denied), and directory change event 5136. Correlate request identifier, requester, template, issuance time, change ticket and certificate metadata. Log fields and availability depend on configuration. Protect logs and avoid publishing certificates with private keys.

## Example finding (synthetic)
Title: Excessive certificate template administrative access.
Observation: A fictional support group has write permission on a test authentication template.
Impact: Unauthorized template modifications could weaken identity assurance.
Remediation: Remove unnecessary write access, preserve required enrollment, document approved administrators.
Retest: Confirm revised ACL and successful normal enrollment. Severity depends on effective rights, published state, trust and business impact.

## Interview review
- What distinguishes a CA from a template? The CA issues certificates; templates describe policy for issuance.
- Does an issued certificate always allow domain authentication? No; trust, intended use, identity mapping and authentication policy matter.
- Why is certificate revocation important? It communicates that a previously issued certificate should no longer be trusted, subject to relying-party validation.
- Why record patch levels? Certificate mapping and issuance behavior change with security updates.
- Why audit template owners? Owners may have effective control over permissions.

## Reading and attribution
- [Serioton reference](https://seriotonctf.github.io/ADCS-Attacks-with-Certipy/) — inspiration for category-based organization, indexed excerpt reviewed.
- [Certipy upstream](https://github.com/ly4k/Certipy) — current tool documentation and ESC taxonomy.
- [Microsoft AD CS documentation](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/)
- [Microsoft KB5014754](https://support.microsoft.com/help/5014754) — certificate authentication changes; review current update applicability.

This is original assessment-oriented material, not a reproduction of the reference's exploitation commands. Lab execution and ESC17 definition remain unverified.

## Tool research and enterprise validation

The [AD CS tooling catalog](../research/ADCS-TOOLS.md) contains 28 GitHub projects spanning AD CS research, audit, administration, certificate analysis, detection and monitoring. Select tools by evidence requirement rather than assuming identical coverage.

### Version-aware validation checklist
- Record OS build and security-update level for every CA and DC in scope; compare certificate mapping policy with [KB5014754](https://support.microsoft.com/help/5014754). Historical descriptions of compatibility mode may not reflect patched DC behavior.
- Establish template publication status, intended EKUs, approved enrollment population, administrative ownership and issuance requirements with the PKI team.
- Compare scanner observations with independently collected CA and directory configuration. Preserve disagreements and collection errors as limitations.
- Review historical issuance evidence where approved; correlate request and issuance records using CA identity and request ID, and review relevant directory audit activity. Do not infer compromise from issuance alone.
- Confirm audit settings, retention, time synchronization, event forwarding and SIEM ingestion. Microsoft documents CA events 4886 and 4887 in its [secure administration guide](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority).
- Prioritize changes with the service owner; test ordinary enrollment, renewal, revocation and authentication after approved remediation. Document rollback and residual risk.

### Synthetic lab deliverable
Build a test CA inventory and record template ownership, intended use, authorized enrollment population and approval policy. Compare these to a fictional business requirement, classify deviations, propose changes and write a retest plan. Collect normal test enrollment events if a lab is available. Mark any unexecuted exercise as untested.
