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

## ESC1–ESC17: certificate security classification

The ESC taxonomy is research terminology, not a universal vulnerability scoring standard. It distinguishes configuration and software exposure. Review current scope and version; the 2026 catalog includes ESC17. [Research taxonomy](https://github.com/ly4k/Certipy/wiki/03-%E2%80%90-Resources) · [Microsoft posture guidance](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates) · [Interactive encyclopedia](../docs/library.html#reference-desk).

### ESC1 — Client certificate identity assurance

Identity naming and certificate purpose are separate controls. An inappropriate template policy can undermine confidence in the identity represented by a client certificate.

**Evidence:** Compare the approved identity-naming policy and template purpose with current configuration, owner and issuance records. Review normal authentication evidence separately.

**Protection and retest:** Limit identity naming and issuance scope to the approved business purpose. Retest ordinary enrollment and authentication without changing mapping enforcement.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates) · [Related incident CS-027](../case-studies/REAL-WORLD-INDEX.md)

### ESC2 — Broad certificate purpose

Certificates intended for several purposes may be trusted by more services than the owner anticipated. A broad purpose is not automatically a demonstrated authentication incident.

**Evidence:** Review the documented certificate purpose, relying-service requirements and published template inventory with the PKI owner.

**Protection and retest:** Narrow purposes to business requirements; confirm intended services still validate the certificate.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

### ESC3 — Enrollment agent governance

Enrollment agents can serve legitimate delegated certificate enrollment. Agent authorization and the enrollment population require independent oversight.

**Evidence:** Review approved agents, delegated enrollment requirements, accountability and ordinary request records.

**Protection and retest:** Restrict agents to approved purposes and populations; retest permitted enrollment.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)

### ESC4 — Template administration

A certificate template is a directory configuration object with an owner and security descriptor. Unapproved changes to its policy can affect later issuance.

**Evidence:** Compare ownership, approved delegation and change records to the intended administration model.

**Protection and retest:** Remove unjustified administrative access through change control; confirm effective policy and ordinary enrollment.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

### ESC5 — PKI infrastructure permissions

PKI relies on several directory and host objects, not just certificate templates. Infrastructure integrity is foundational to relying-service trust.

**Evidence:** Review asset ownership, approved access and dated security configuration for the PKI infrastructure within scope.

**Protection and retest:** Protect administration and monitor configuration changes; validate normal service and recovery dependencies.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)

### ESC6 — CA-wide identity naming policy

A CA can impose policies that apply across templates. A template review alone may therefore be incomplete.

**Evidence:** Review CA-wide policy with the PKI owner and compare intended naming rules with approved issuance evidence.

**Protection and retest:** Remove unjustified policy overrides through approved changes and test representative ordinary requests.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

### ESC7 — CA administrative delegation

CA administrators and certificate managers have distinct duties; poorly governed assignments can undermine issuance decisions.

**Evidence:** Review role assignment, owner justification, separation of duties and administrative audit.

**Protection and retest:** Limit CA management rights to accountable roles and validate ordinary administrative and enrollment operations.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)

### ESC8 — Web enrollment authentication

Certificate enrollment over IIS requires its own authentication and channel protections. Weaknesses in endpoint assurance can undermine the identity represented by enrollment.

**Evidence:** Inventory approved enrollment services, review endpoint security posture and correlate CA issuance records with ordinary enrollment activity.

**Protection and retest:** Retire unused endpoints; apply Microsoft-supported HTTPS and Extended Protection guidance as applicable; verify legitimate client compatibility.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates) · [Related incident CS-028](../case-studies/REAL-WORLD-INDEX.md)

### ESC9 — Template security extension

The certificate security extension supports identity binding. Template-level policy and current relying-party enforcement must be considered independently.

**Evidence:** Compare approved template policy, certificate metadata from ordinary enrollment and applicable DC updates with mapping guidance.

**Protection and retest:** Use supported certificate issuance and mapping policy; validate normal certificate-based sign-in.

[Reference](https://support.microsoft.com/help/5014754)

### ESC10 — Schannel and certificate mapping

Certificate-to-account mapping behavior differs across authentication services. Historical mapping settings may not represent current supported behavior.

**Evidence:** Record the relying service, build, installed updates and applicable mapping policy. Review normal authentication results.

**Protection and retest:** Follow current vendor guidance and test legitimate authentication after approved changes.

[Reference](https://support.microsoft.com/help/5014754)

### ESC11 — RPC enrollment channel protection

RPC enrollment has transport protections distinct from IIS enrollment. An assessment of web endpoints cannot establish RPC security.

**Evidence:** Review approved RPC enrollment policy, supported channel protection and normal request evidence.

**Protection and retest:** Require supported protection appropriate to the service; validate ordinary enrollment compatibility.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

### ESC12 — Specific YubiHSM2 key protection concern

The upstream taxonomy describes a specific hardware-security-module context; it is not a generic designation for all CA servers or all HSMs.

**Evidence:** Inventory the actual HSM model and supported integration, vendor advisories, key custody procedures and approved administrative scope.

**Protection and retest:** Apply applicable vendor guidance and verify protected key operations and supported recovery with the PKI owner.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)

### ESC13 — Issuance policy and directory authorization

Certificate issuance policy can influence authorization context when integrated with directory group policy. The business purpose of such linkage must be understood.

**Evidence:** Review documented issuance policy associations and approved authorization requirements with the directory and PKI owners.

**Protection and retest:** Remove unjustified associations through controlled changes; validate normal resource authorization.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

### ESC14 — Explicit certificate mapping

Explicit account mappings have different assurance properties depending on how identity is bound. Historical configuration should be assessed against current strong-mapping guidance.

**Evidence:** Review approved mappings and their ownership, current update level and normal authentication evidence.

**Protection and retest:** Use supported strong mapping and govern who administers identity associations; retest ordinary sign-in.

[Reference](https://support.microsoft.com/help/5014754)

### ESC15 — Application policy validation — CVE-2024-49019

A disclosed AD CS software flaw concerns certificate application policy handling. Its applicability differs from ordinary template governance findings.

**Evidence:** Compare CA builds and installed updates against the vendor advisory; review relevant template inventory and ordinary issuance.

**Protection and retest:** Apply the applicable Microsoft security updates, review template policy and validate normal certificate issuance.

[Reference](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-49019)

### ESC16 — CA-wide security extension omission

Certificate identity-binding information can be affected by CA-level policy. This is a distinct scope from template-level omission.

**Evidence:** Review approved CA extension policy, applicable CA/DC updates and public test certificate metadata.

**Protection and retest:** Restore supported identity-binding behavior with PKI owners and verify normal authentication under current enforcement.

[Reference](https://support.microsoft.com/help/5014754)

### ESC17 — Server certificate identity assurance

The 2026 upstream taxonomy adds a server-authentication category. It concerns assurance that certificates represent authorized service identities, unlike client-account authentication. Actual downstream impact depends on service trust and context.

**Evidence:** Review approved server certificate purpose, service ownership, identity-naming governance and historical issuance for legitimate services. Do not infer service compromise from a template label.

**Protection and retest:** Require accountable service enrollment, approved name authorization and appropriate issuance controls; validate normal server certificate and hostname checks.

[Reference](https://research.qu35t.pw/en/blog/esc17-introduction-threat-model/)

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

This is original assessment-oriented material, not a reproduction of the reference's exploitation commands. The ESC17 category has been cross-checked against the 2026 research taxonomy. Live AD CS assessment and lab execution remain unverified.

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
