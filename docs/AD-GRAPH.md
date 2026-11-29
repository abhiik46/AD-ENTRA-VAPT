# AD Graph Studio v2 — technical concept reference

56 original concept nodes and 82 undirected architectural/control relationships. These are educational and defensive relationships, not an executable attack sequence, reachability proof or automated assessment. Every node contains six explanatory fields and two reading references. The interactive version includes notes, evidence status, review tracking and JSON export. Notes must not contain real secrets or client evidence.

[Open standalone graph](ad-graph.html)

## Foundation

### Forest & domains

**How it works:** An AD forest shares schema and configuration; domains partition directory data and administrative scope. A domain is not an independent security boundary within its forest.

**Risk:** A compromised identity control plane can affect trust across the forest.

**Evidence:** Approved forest and domain inventory, owners, topology and business boundaries.

**Detection:** Monitor changes to forest configuration and privileged directory administration.

**Hardening and retest:** Protect all identity control-plane assets, separate administration and document recovery scope.

**Exercise:** Draw a fictional two-domain forest and verify both domains are represented in an approved inventory.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/02-directory.md)

### DNS & time

**How it works:** AD service discovery uses DNS records; reliable time supports Kerberos authentication. DNS and time are operational dependencies rather than authorization controls.

**Risk:** Misconfigured dependencies can cause failures and impair visibility; unexpected changes may indicate tampering.

**Evidence:** Resolver configuration, domain service records, approved time source and clock status.

**Detection:** Review DNS configuration changes and time synchronization errors.

**Hardening and retest:** Restrict DNS administration, maintain approved resolvers and monitor time health.

**Exercise:** In an isolated lab compare expected DNS service records and time source to client observations.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/investigate-domain) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Domain controllers

**How it works:** DCs host directory and authentication services. Their integrity is foundational to domain trust.

**Risk:** Unauthorized DC administration or integrity loss can affect many identities and services.

**Evidence:** DC inventory, build, patch, protected administrative access and backup records.

**Detection:** Correlate DC integrity alerts, privileged logons and directory change audit.

**Hardening and retest:** Treat DCs as identity control-plane assets with dedicated administration and tested recovery.

**Exercise:** Review a fictional DC baseline and identify missing integrity and recovery evidence.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Directory replication

**How it works:** Replication distributes directory data and changes between authorized DCs. Topology and schedule affect consistency.

**Risk:** Unexpected replication permissions or integrity failures can undermine directory confidentiality or consistency.

**Evidence:** Approved replication principals, topology, health summary and change records.

**Detection:** Review unexpected replication-related activity and replication errors with appropriate auditing.

**Hardening and retest:** Restrict replication privileges to justified principals and monitor directory health.

**Exercise:** Compare two synthetic replication summaries and classify a missing result as unknown.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Asset & scope inventory

**How it works:** An identity assessment begins with a dated forest, domain, tenant and asset inventory. A graph represents only its collection scope.

**Risk:** Incomplete inventory hides gaps; missing evidence must not be interpreted as a passing control.

**Evidence:** Approved asset list, owners, collection time, exclusions and collection coverage.

**Detection:** Reconcile evidence sources with inventory; report unmonitored assets separately.

**Hardening and retest:** Assign owners and review scope at each assessment.

**Exercise:** Given five fictional DCs and reports for four, record four covered and one unknown.

[Reference](https://learn.microsoft.com/en-ca/defender-for-identity/security-assessment) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

### Graph evidence quality

**How it works:** A graph edge is a relationship claim, not necessarily a verified access path. Separate dependencies, observations and inferred relationships.

**Risk:** Stale or differently scoped data can produce false conclusions.

**Evidence:** Relationship definition, date, source, scope and independent evidence.

**Detection:** Check whether source data is complete and corroborated.

**Hardening and retest:** Store confidence and time with each observation; retest after changes.

**Exercise:** Classify a fictional relationship as documented, inferred or unknown and justify it.

[Reference](https://learn.microsoft.com/en-ca/defender-for-identity/security-assessment) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

### Forest & external trust governance

**How it works:** Trust relationships support authentication across administrative boundaries. Trust configuration and actual resource authorization are separate.

**Risk:** Unnecessary or poorly governed trusts expand dependencies and complicate incident response.

**Evidence:** Trust inventory, owner, approved purpose, boundaries, review date and applicable policy.

**Detection:** Review trust configuration changes against change control and authentication context.

**Hardening and retest:** Review trust necessity, monitor configuration and document recovery boundaries.

**Exercise:** Draw two fictional forests and explain which evidence is needed to establish authorized access.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/02-directory.md)

## Authentication

### Kerberos

**How it works:** Kerberos uses a KDC to issue tickets for authentication. The resource still evaluates authorization separately.

**Risk:** Weak account protection, legacy configuration or compromised authentication infrastructure can undermine ticket assurance.

**Evidence:** Supported encryption policy, time health, account governance and normal ticket-request logs.

**Detection:** Review event 4768 and 4769 in context; event versions and auditing vary.

**Hardening and retest:** Maintain supported encryption, protect privileged and service identities, and investigate anomalies.

**Exercise:** Explain a normal test sign-in using fictional ticket-request records without extracting ticket material.

[Reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### NTLM & legacy auth

**How it works:** NTLM is a challenge-response family. Its continued use often reflects application or device dependencies.

**Risk:** Legacy authentication can weaken assurance and complicate enforcement of modern controls.

**Evidence:** Approved NTLM dependency inventory, applicable policy and authentication audit.

**Detection:** Review NTLM-related audit and unexpected legacy authentication usage.

**Hardening and retest:** Reduce unnecessary use through staged compatibility testing and supported alternatives.

**Exercise:** Classify three fictional applications by known or unknown NTLM dependency.

[Reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### LDAP signing

**How it works:** LDAP accesses directory data. Signing protects message integrity; TLS protects transport confidentiality; channel binding is a distinct assurance mechanism.

**Risk:** Weak or incompatible configurations can expose directory communications or interrupt legitimate services.

**Evidence:** OS build, resultant LDAP signing and channel-binding policy, and dependency inventory.

**Detection:** Review LDAP audit and compatibility failures; verify logging configuration first.

**Hardening and retest:** Apply supported settings after testing dependencies and record exceptions.

**Exercise:** Compare an approved policy baseline against fictional resultant policy evidence.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### SMB integrity

**How it works:** SMB supports file and resource sharing. Signing provides integrity and encryption provides confidentiality.

**Risk:** Inadequate protection or excessive resource permissions may expose data or undermine trust.

**Evidence:** Client and server signing configuration, approved shares, access matrix and build.

**Detection:** Review unexpected share access and configuration changes using available audit.

**Hardening and retest:** Apply supported signing and encryption requirements, and restrict share and file permissions.

**Exercise:** Compare synthetic client and server signing records; explain why signing is not authorization.

[Reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### Kerberos preauthentication

**How it works:** Preauthentication contributes to initial Kerberos identity assurance. Account exceptions and encryption policy require separate review.

**Risk:** Obsolete exceptions and weak account governance can undermine assurance.

**Evidence:** Approved exception list, supported DC build, policy and normal test authentication records.

**Detection:** Review TGT request events with current event schema and audit configuration; a single event is not proof.

**Hardening and retest:** Review exceptions and maintain supported account and encryption policy.

**Exercise:** Compare fictional normal TGT events with approved account policy.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### Remote administration boundaries

**How it works:** RDP, WinRM, WMI and SMB serve distinct legitimate management purposes; authentication does not automatically authorize remote administration.

**Risk:** Excessive remote administration expands the impact of an identity compromise.

**Evidence:** Management service inventory, firewall policy, approved admins and endpoint baseline.

**Detection:** Correlate remote logons with device identity and approved maintenance windows.

**Hardening and retest:** Use dedicated management networks and protected administrator identities.

**Exercise:** Compare two fictional maintenance sessions and identify which lacks authorization.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

## Governance

### User lifecycle

**How it works:** User accounts represent people or designated functions. Ownership, lifecycle and authentication policy are separate controls.

**Risk:** Obsolete, shared or poorly governed accounts increase unauthorized access risk.

**Evidence:** Current owner, account status, business purpose, access review and authentication policy.

**Detection:** Review account creation, enablement, disablement and unexpected authentication events.

**Hardening and retest:** Implement joiner-mover-leaver controls and separate privileged identities.

**Exercise:** Classify fictional accounts as active, obsolete or insufficient evidence.

[Reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/10-governance.md)

### Groups & membership

**How it works:** Groups collect entitlements. Nested membership means direct and effective membership can differ.

**Risk:** Unjustified privileged membership can undermine least privilege and accountability.

**Evidence:** Approved access requests, direct and effective membership and group owners.

**Detection:** Review group-change events 4728, 4732 and 4756 as applicable to scope.

**Hardening and retest:** Recertify privileged access, remove obsolete grants via approved changes and verify normal service.

**Exercise:** Compare fictional approval records with membership evidence and explain one discrepancy.

[Reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/04-ad-assessment.md)

### Directory ACLs

**How it works:** A security descriptor governs access to an object. Ownership, inheritance, allow and deny entries and context affect effective rights.

**Risk:** Excessive delegated administration can weaken directory-object integrity.

**Evidence:** Approved delegation, object owner, ACL and effective-permission assessment.

**Detection:** Review changes to sensitive objects and their security descriptors; audit coverage varies.

**Hardening and retest:** Limit delegated rights to business need, review inheritance and test authorized operations.

**Exercise:** Explain why a single permission entry does not establish effective access.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/04-ad-assessment.md)

### Group Policy

**How it works:** GPOs centralize settings. Links, filtering and processing determine which settings apply.

**Risk:** Unauthorized policy changes can affect many systems; a configured policy may not actually apply.

**Evidence:** GPO ownership, links, approved changes, filtering and resultant policy.

**Detection:** Review directory and policy-change records together with endpoint telemetry.

**Hardening and retest:** Restrict policy administration, maintain approved baselines and validate resultant policy.

**Exercise:** Use the academy's harmless test GPO lab to compare intended and actual settings.

[Reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

### Service accounts

**How it works:** Service identities support applications and scheduled workloads. Their lifecycle differs from human user accounts.

**Risk:** Unowned or overprivileged service identities create long-lived exposure and recovery dependencies.

**Evidence:** Service owner, approved scope, credential rotation metadata and usage records.

**Detection:** Monitor unusual usage and unauthorized account or privilege changes.

**Hardening and retest:** Prefer supported managed service identity mechanisms and least privilege; validate service continuity.

**Exercise:** Assign owners and review dates to a fictional service-account inventory.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/10-governance.md)

### Windows LAPS

**How it works:** Windows LAPS manages local administrator password rotation and backup according to configured policy.

**Risk:** Inconsistent rotation coverage or overly broad access to stored credentials can undermine endpoint security.

**Evidence:** Policy coverage, authorized readers, rotation metadata and inventory; no secret values needed.

**Detection:** Review policy and authorization changes plus applicable LAPS operational events.

**Hardening and retest:** Use current supported policy, restrict readers and verify rotation evidence.

**Exercise:** Classify fictional devices using rotation metadata only.

[Reference](https://attack.mitre.org/mitigations/M1043/) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

### Delegation governance

**How it works:** Kerberos delegation supports service workflows acting in a scoped delegated context. Different delegation models have different requirements.

**Risk:** Obsolete or excessive delegation undermines intended privilege separation.

**Evidence:** Service owner, delegation purpose and scope, approval record and dependencies.

**Detection:** Review unexpected delegation changes with directory audit and service context.

**Hardening and retest:** Remove obsolete delegation through approved change and validate service function.

**Exercise:** Compare three fictional service delegation approvals against current business needs.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/04-ad-assessment.md)

### Protected account governance

**How it works:** Protected administrative groups and accounts have special security descriptor management, including AdminSDHolder and SDProp.

**Risk:** Unauthorized protected-account policy changes may undermine directory integrity.

**Evidence:** Protected account inventory, approved administrative policy and change history.

**Detection:** Correlate unexpected directory security-descriptor changes with appropriate audit coverage.

**Hardening and retest:** Restrict protected-account administration; verify expected access without altering production policy.

**Exercise:** Explain why an ordinary OU delegation is not sufficient evidence for a protected account.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../textbook/04-ad-assessment.md)

### Computer account lifecycle

**How it works:** Computer accounts represent domain-joined systems. Device ownership, join policy and lifecycle are separate governance controls.

**Risk:** Unowned or unmanaged computer accounts reduce accountability.

**Evidence:** Approved provisioning process, computer inventory, owners and retirement status.

**Detection:** Compare computer account creation and changes with approved provisioning.

**Hardening and retest:** Restrict provisioning to business requirements and retire obsolete objects.

**Exercise:** Classify fictional computers as managed, retired or unknown.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Managed service accounts

**How it works:** Group managed service accounts support managed credentials and service identity lifecycle. Authorized host access is a distinct control.

**Risk:** Overbroad access and missing ownership can weaken service identity protection.

**Evidence:** Approved service identity inventory, host authorization and rotation metadata; no password values needed.

**Detection:** Review changes to service identity configuration and authorized host assignments.

**Hardening and retest:** Use supported managed accounts where appropriate and verify authorized scope.

**Exercise:** Review a fictional service inventory and identify missing host authorization evidence.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts) · [Academy guide](../textbook/10-governance.md)

### Service identity assurance

**How it works:** Service principal names identify Kerberos service instances. Service identity management, credential lifecycle and authorized service scope are separate from ticket issuance.

**Risk:** Unowned service identities or outdated credential policies can weaken the assurance of business services.

**Evidence:** Approved service inventory, owner, supported account type and rotation evidence; avoid retrieving secrets.

**Detection:** Correlate service authentication events with approved service activity and relevant configuration changes.

**Hardening and retest:** Use supported managed identities for suitable services and review obsolete service accounts.

**Exercise:** Review a fictional inventory containing an unowned service account and a managed service account.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts) · [Academy guide](../textbook/10-governance.md)

### Legacy Group Policy data

**How it works:** Historical policy artifacts may contain data that should not be present in shared policy storage. Legacy configurations require lifecycle review even after security updates.

**Risk:** Sensitive data left in shared configuration can remain accessible after the original feature is retired.

**Evidence:** Approved policy inventory, historical artifact review performed by owner and cleanup records; do not collect secret values.

**Detection:** Review unauthorized policy changes and findings from approved configuration inspection.

**Hardening and retest:** Remove obsolete artifacts through controlled remediation and rotate affected credentials when warranted by incident procedure.

**Exercise:** Given a fictional deprecated policy artifact, identify its owner, cleanup evidence and retest requirement.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

## PKI

### Certification authority

**How it works:** A CA issues signed certificates under its policy. CA host integrity, key custody and trust lifecycle matter independently.

**Risk:** Loss of CA integrity can undermine relying-party trust and may require coordinated recovery.

**Evidence:** CA inventory, approved administrators, certificate chain, key custody and audit settings.

**Detection:** Correlate CA administrative changes and issuance events with approved requests.

**Hardening and retest:** Protect CA infrastructure as a critical identity service and rehearse supported recovery.

**Exercise:** Inspect a fictional CA inventory and identify missing ownership or audit evidence.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

### Certificate templates

**How it works:** Templates describe issuance policy, intended purposes and enrollment requirements. A published template has a business purpose and owner.

**Risk:** Unjustified certificate policy or administration can weaken identity assurance.

**Evidence:** Template inventory, owner, approved purposes, issuance requirements and enrollment population.

**Detection:** Review template and CA configuration changes; correlate issuance records with approved activity.

**Hardening and retest:** Restrict unnecessary template control, preserve normal enrollment and verify approved fixes.

**Exercise:** Compare an ordinary test template to a fictional employee authentication requirement.

[Reference](https://learn.microsoft.com/en-ie/defender-for-identity/security-assessment) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

### Certificate mapping

**How it works:** A relying party maps a certificate to an identity under applicable trust and mapping policy. Issuance is not proof of successful logon.

**Risk:** Outdated mapping assumptions may lead to incorrect risk judgments or weak identity assurance.

**Evidence:** DC build and update records, mapping configuration and normal certificate-authentication evidence.

**Detection:** Review authentication events and certificate mapping errors in their version-specific context.

**Hardening and retest:** Follow current Microsoft certificate mapping guidance and test legitimate authentication after changes.

**Exercise:** Distinguish a valid certificate, a trusted chain and successful identity mapping in a synthetic example.

[Reference](https://support.microsoft.com/help/5014754) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

### CA audit & enrollment channels

**How it works:** CA auditing and enrollment services provide distinct evidence and configuration surfaces. Audit availability depends on configuration and collection.

**Risk:** Unmonitored issuance and unnecessarily exposed enrollment services can reduce assurance.

**Evidence:** CA audit policy, approved enrollment endpoints, issuance records and sensor coverage.

**Detection:** Correlate ordinary certificate requests and issuance with events 4886/4887 when enabled.

**Hardening and retest:** Disable unused enrollment services through approved change and validate normal issuance and log ingestion.

**Exercise:** Match a fictional approved request to an issuance record; record missing logs as unknown.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

### Certificate posture assessment

**How it works:** Certificate posture review distinguishes template policy, CA configuration, endpoint protections, mapping and host security.

**Risk:** A scanner result may be incomplete or version-dependent; issuance alone is not proof of identity access.

**Evidence:** Approved template and CA baselines, OS builds, patch state and assessment coverage.

**Detection:** Compare posture findings with independently collected configuration and current vendor guidance.

**Hardening and retest:** Validate applicability, assign remediation owners and retest ordinary enrollment.

**Exercise:** Classify a fictional certificate assessment as confirmed, not applicable or insufficient evidence.

[Reference](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

### CA key custody & revocation

**How it works:** CA private keys are sensitive trust anchors. Certificate revocation, key protection, backup and service continuity are distinct controls.

**Risk:** Loss of key integrity can affect trust beyond one account; revocation and recovery may require coordinated action.

**Evidence:** Approved key custody controls, backup and recovery procedures, CRL or OCSP publication health, ownership and audit.

**Detection:** Review CA administrative activity and approved key lifecycle events without accessing key material.

**Hardening and retest:** Protect CA key custody, restrict administration and test revocation availability and normal certificate validation.

**Exercise:** Assess a fictional expired CRL record and distinguish service availability from key compromise.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

## Protection

### Privileged workstations

**How it works:** Dedicated administrative workstations isolate privileged operations from ordinary browsing and productivity activity.

**Risk:** Shared administrative contexts can undermine the intended separation of trust and credentials.

**Evidence:** Approved admin device inventory, access policy, endpoint baseline and owner.

**Detection:** Review unexpected privileged sign-ins and device compliance changes.

**Hardening and retest:** Use protected administration, dedicated identities and hardened management endpoints.

**Exercise:** Draw a fictional admin workflow and identify approved device and role boundaries.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

### ITDR & telemetry

**How it works:** Identity detection and response combines authentication, directory, endpoint and cloud activity in context.

**Risk:** Incomplete visibility can hide unauthorized changes; a single alert is not evidence of confirmed compromise.

**Evidence:** Audit policy, sensor coverage, central ingestion, retention and benign test events.

**Detection:** Correlate actor, target, time, source, result and change approval; preserve uncertainty.

**Hardening and retest:** Validate telemetry through normal test events and documented response playbooks.

**Exercise:** Build a timeline using five fictional records and distinguish fact from inference.

[Reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

### Forest recovery

**How it works:** Supported recovery requires known-good backups, dependency planning and verified restoration of identity services.

**Risk:** A successful backup job alone does not establish recoverability or trust.

**Evidence:** Protected backup inventory, restore-test evidence, owners and recovery objectives.

**Detection:** Review changes to backup administration and restoration readiness.

**Hardening and retest:** Isolate recovery authority and test supported restore procedures in a dedicated environment.

**Exercise:** Create a synthetic recovery acceptance checklist for DNS, replication and normal logon.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

### CVE applicability & patch evidence

**How it works:** A vulnerability identifier describes a published issue, not proof that every server is affected. Microsoft documented Certighost CVE-2026-54121 as an AD CS elevation-of-privilege issue with a July 2026 update.

**Risk:** Incomplete patch inventory and outdated product assumptions can misstate exposure.

**Evidence:** Vendor advisory, affected product/build, installed update, verification date and owner.

**Detection:** Monitor vendor advisories and confirm installed updates through approved inventory.

**Hardening and retest:** Use supported security updates and verify applicability with the service owner.

**Exercise:** Compare a fictional patch inventory to the vendor advisory; mark missing version data unknown.

[Reference](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

### Audit coverage validation

**How it works:** Audit settings, event forwarding, sensors, retention and time synchronization are separate dependencies. Automatic auditing has sensor-version and server-role constraints.

**Risk:** Missing telemetry can hide activity; absence of events is not absence of an incident.

**Evidence:** Audit configuration, source inventory, sensor version, ingestion and retention evidence.

**Detection:** Generate ordinary authorized test events and confirm they appear in the approved monitoring platform.

**Hardening and retest:** Define required log coverage and test it periodically.

**Exercise:** Given a fictional CA test event absent from the SIEM, list collection stages to validate.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

### Recovery acceptance criteria

**How it works:** Recovery requires a supported plan, known-good backups, independent restore evidence and service validation.

**Risk:** A successful backup job alone does not establish that identity can be safely restored.

**Evidence:** Recovery owners, protected backups, dated restore test and acceptance criteria.

**Detection:** Track changes to backup administration and test results.

**Hardening and retest:** Rehearse supported recovery in isolation; validate DNS, replication and normal logon.

**Exercise:** Write a synthetic acceptance record with separate backup and restoration results.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

### Local administrator rotation

**How it works:** Windows LAPS can manage local administrator password rotation and backup according to supported policies. Evidence of rotation is separate from password retrieval.

**Risk:** Unmanaged local accounts and unjustified reader permissions reduce endpoint assurance.

**Evidence:** Applicable policy, authorized readers, rotation metadata and device coverage.

**Detection:** Review LAPS operational events and changes to policy or read authorization.

**Hardening and retest:** Validate rotation and scope without collecting password values.

**Exercise:** Classify fictional endpoint rotation records and mark missing evidence unknown.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

### Endpoint credential protection

**How it works:** Windows credentials and authentication material have distinct storage and runtime protections. Credential Guard and LSA protection are defense-in-depth features, not substitutes for protected administration.

**Risk:** Loss of endpoint integrity can affect credential confidentiality; a protection setting alone does not establish that every credential is safe.

**Evidence:** Supported OS and hardware, effective security configuration, endpoint coverage and approved exceptions.

**Detection:** Correlate endpoint credential-access alerts with identity and device context; do not collect credential material for the exercise.

**Hardening and retest:** Enable supported credential protections, restrict unnecessary local administrators and validate application compatibility.

**Exercise:** Compare fictional endpoint protection records and classify unsupported hardware separately from a missing control.

[Reference](https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

### Directory database & backup confidentiality

**How it works:** Directory database and system-state backup material are highly sensitive identity assets. Access to backups requires independent governance.

**Risk:** Unauthorized access to sensitive backups can affect forest-wide confidentiality and recovery trust.

**Evidence:** Backup access policy, encryption, storage location, approved administrators and access audit; no database contents needed.

**Detection:** Review unusual backup access, changes to backup permissions and DC integrity alerts.

**Hardening and retest:** Protect backups with independent administration, access restrictions and supported recovery processes.

**Exercise:** Classify a fictional backup access review without opening any sensitive database.

[Reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

### Identity change integrity

**How it works:** Changes to authentication methods, directory objects and trust configuration are sensitive administrative operations. Change auditing needs baseline context.

**Risk:** Unauthorized durable identity changes may persist after a password reset.

**Evidence:** Approved change tickets, actor and target records, before/after configuration and affected scope.

**Detection:** Correlate directory change events and cloud audit logs with authorized administration; log availability varies.

**Hardening and retest:** Restrict sensitive changes, review privileged access and validate incident containment across affected identity types.

**Exercise:** Compare fictional approved and unexplained identity changes and propose a response decision.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

### Incident containment & confidence

**How it works:** Incident response separates confirmed facts, hypotheses, containment actions and recovery acceptance. Identity incidents can involve human, device and application identities.

**Risk:** Narrow containment may leave related access active; premature closure may overlook unresolved evidence.

**Evidence:** Incident scope, account and application owners, timeline, authorized containment actions and verified outcomes.

**Detection:** Correlate sign-in, audit, endpoint and resource records; record gaps explicitly.

**Hardening and retest:** Coordinate containment across responsible teams and independently verify restored assurance.

**Exercise:** Create a fictional incident status table with confirmed, suspected and unknown observations.

[Reference](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

## Hybrid

### Entra synchronization

**How it works:** Connect Sync and Cloud Sync transfer configured identity attributes; synchronization and authentication are distinct functions.

**Risk:** Unprotected sync infrastructure or unclear source authority can undermine hybrid governance.

**Evidence:** Sync inventory, ownership, scope, health and protected administrative access.

**Detection:** Review sync configuration changes and identity audit for approved activity.

**Hardening and retest:** Protect sync systems as identity infrastructure and verify independent cloud administration.

**Exercise:** Map a fictional on-premises OU to a test tenant scope without provisioning or changing a real tenant.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/HYBRID-RECOVERY.md)

### AD FS & federation

**How it works:** Federation allows relying parties to trust identity assertions from an identity provider. Signing and configuration integrity are essential.

**Risk:** A compromised identity provider can undermine downstream authentication assurance.

**Evidence:** Federation design, key custody, approved trust configuration and service health.

**Detection:** Monitor unauthorized federation configuration changes and anomalous sign-in activity.

**Hardening and retest:** Protect federation administration and coordinate provider-supported recovery.

**Exercise:** Explain why restoring an application does not establish restored federation trust.

[Reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/08-hybrid.md)

### Entra access policy

**How it works:** Conditional Access evaluates scoped sign-in signals and applies grant requirements; report-only policy does not enforce access.

**Risk:** Unjustified policy exclusions or incomplete coverage can weaken cloud assurance.

**Evidence:** Policy state, targets, exclusions, sign-in results and emergency access design.

**Detection:** Review risky sign-ins and policy change audit, subject to licensing and collection.

**Hardening and retest:** Use strong authentication and approved staged policy deployment.

**Exercise:** Classify a synthetic report-only policy against an enforcement requirement.

[Reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### App & workload identities

**How it works:** A service principal represents an application in a tenant. Application permissions and delegated permissions are distinct.

**Risk:** Unjustified grants or unowned applications can create durable access beyond a user session.

**Evidence:** Application ownership, consent inventory, credential expiry metadata and resource audit.

**Detection:** Review app permission changes, workload sign-ins and unauthorized credential changes.

**Hardening and retest:** Require ownership and least privilege; revoke unauthorized grants through approved response.

**Exercise:** Compare a fictional application permission record to a stated business purpose.

[Reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

### Phishing-resistant authentication

**How it works:** Authentication strength is not equivalent to registration count. Policy targeting, exclusions and actual sign-in outcomes matter.

**Risk:** Weak or incomplete authentication policy can reduce confidence in user identity.

**Evidence:** Policy state, authentication strength, scope, exclusions and ordinary sign-in evidence.

**Detection:** Review sign-in authentication details and applicable policy outcomes.

**Hardening and retest:** Use supported phishing-resistant methods and staged policy deployment with recovery safeguards.

**Exercise:** Compare an enrolled user with a fictional policy evaluation and distinguish registration from enforcement.

[Reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-mfa-strength) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### Authentication flow governance

**How it works:** Device authorization supports input-constrained devices; organizations should review its legitimate use separately from other authentication flows.

**Risk:** Unnecessary or ungoverned authentication flows can weaken assurance.

**Evidence:** Approved use cases, policy state and applicable sign-in records.

**Detection:** Review authentication protocol and sign-in context; confirm telemetry availability.

**Hardening and retest:** Restrict unnecessary flows through approved Conditional Access changes and compatibility tests.

**Exercise:** Review a fictional device-code policy in report-only mode against its business requirement.

[Reference](https://learn.microsoft.com/en-in/entra/identity/conditional-access/policy-block-authentication-flows) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### Identity risk & response

**How it works:** Sign-in risk and user risk are different assessments. Policy behavior depends on licensing, targeting and configuration.

**Risk:** Unreviewed risk signals or overbroad exclusions can undermine response.

**Evidence:** Risk policy configuration, coverage, review records and response ownership.

**Detection:** Correlate identity risk with sign-in, endpoint and authorized activity; avoid assuming every alert is compromise.

**Hardening and retest:** Establish risk response procedures and preserve emergency access.

**Exercise:** Classify a synthetic risk alert as requiring investigation, not automatically compromised.

[Reference](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### Workload Conditional Access

**How it works:** Workload identity controls differ from user policies; supported service principals require direct targeting for applicable policies.

**Risk:** Assuming user MFA covers non-human identities can create governance gaps.

**Evidence:** Workload inventory, applicable license, direct policy assignments and sign-in evidence.

**Detection:** Review workload sign-in outcomes and policy evaluation where supported.

**Hardening and retest:** Apply supported workload-specific controls and verify application continuity.

**Exercise:** Compare fictional user and workload policies and identify coverage differences.

[Reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

### Session & token lifecycle

**How it works:** Token validity, session revocation and resource-side enforcement are separate. Continuous access evaluation has specific resource and client support.

**Risk:** Assuming every resource immediately enforces every revocation can misstate residual risk.

**Evidence:** Session policy, supported resources, revocation procedures and normal sign-in evidence.

**Detection:** Review identity and resource activity after authorized session containment.

**Hardening and retest:** Use supported controls and validate actual behavior in an approved test tenant.

**Exercise:** Explain why a fictional account reset does not establish every application session has ended.

[Reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

### PIM & privileged role lifecycle

**How it works:** Microsoft Entra Privileged Identity Management supports eligible and active assignments, activation controls and review. Directory roles and Azure resource roles differ.

**Risk:** Permanent or unexplained privileged assignments can undermine least privilege.

**Evidence:** Eligible and active assignments, scope, expiration, approved activation settings and applicable license.

**Detection:** Review role assignment and activation audit, with time and business context.

**Hardening and retest:** Use appropriately scoped time-bound access, protect admin identities and review emergency access separately.

**Exercise:** Classify fictional eligible and active assignments; identify the one with missing business justification.

[Reference](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure) · [Academy guide](../textbook/10-governance.md)

### Application consent governance

**How it works:** Consent establishes application authorization; delegated and application permissions differ. App ownership and resource authorization remain distinct.

**Risk:** Unjustified application grants can persist independently of a human password reset.

**Evidence:** Application ownership, consent inventory, business requirement and permission review records.

**Detection:** Review app permission and consent changes with workload sign-ins and resource audit.

**Hardening and retest:** Restrict unnecessary grants and require accountable owners; retest approved application operations.

**Exercise:** Compare a fictional application's approved purpose with its recorded grants and document discrepancies.

[Reference](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

### Guest & cross-tenant governance

**How it works:** External collaboration introduces identities from other organizations. Cross-tenant settings, resource authorization and lifecycle controls serve distinct purposes.

**Risk:** Unreviewed guest access and unclear partner trust can expose resources beyond the intended business scope.

**Evidence:** Approved partner inventory, guest owners, access reviews and cross-tenant settings.

**Detection:** Review guest invitations, external access and changes to partner policy.

**Hardening and retest:** Use scoped collaboration, periodic access reviews and documented partner governance.

**Exercise:** Review a fictional guest roster containing an expired project and an active partner.

[Reference](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### Device identity & compliance

**How it works:** Device registration, join state and compliance are distinct concepts. Conditional Access can use device context where supported.

**Risk:** Treating a registered device as automatically compliant can misstate assurance.

**Evidence:** Device inventory, join state, ownership, compliance policy and actual sign-in outcomes.

**Detection:** Correlate device changes with identity and endpoint activity.

**Hardening and retest:** Use supported device governance and verify policy evaluation rather than relying on registration alone.

**Exercise:** Classify a fictional registered device with unknown compliance as insufficient evidence.

[Reference](https://learn.microsoft.com/en-us/entra/identity/devices/overview) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### Emergency access governance

**How it works:** Cloud-only emergency access accounts are intended to preserve tenant recovery access during normal authentication outages. They require separate monitoring and testing.

**Risk:** Unmonitored emergency access or shared dependencies can undermine recovery assurance.

**Evidence:** Approved emergency identities, protected authentication, monitoring, owner and dated authorized access test.

**Detection:** Investigate every emergency account sign-in against its documented purpose and response plan.

**Hardening and retest:** Maintain independent emergency access and periodically validate it through controlled procedures.

**Exercise:** Review a fictional recovery design that depends entirely on an unavailable federation service.

[Reference](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) · [Academy guide](../cheatsheets/HYBRID-RECOVERY.md)

## Source attribution and scope

The supplied JSON was inspected for its taxonomy, graph structure and missing control topics. Its offensive procedures, commands and tool execution chains were not copied. Original educational material is based on existing academy content and Microsoft guidance. See [source review](GRAPH-SOURCE-REVIEW.md) for structural findings and limitations.


## V2.1 — visual motion and reference coverage

The interactive graph offers optional gentle floating motion with synchronized connector endpoints. Motion is off by default and respects reduced-motion preferences. This is not a force-directed attack-path engine. Each concept now includes its existing node reference and one or two additional domain-level reading links, verified as relevant background on 2026-11-30. These are not independent verification of every technical claim.

### Foundation

- [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)
- [AD privileged access tier model](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model)

### Authentication

- [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture)
- [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### Governance

- [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts)
- [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### PKI

- [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)
- [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Protection

- [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)
- [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Hybrid

- [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices)
- [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)


## V3 — detailed source-checked study extensions

Reference review: 30 November 2026. Exercises are conceptual and have not been executed. Each extension distinguishes control evidence from proof of compromise.

### Kerberos — Understanding ticket audit evidence

The initial authentication exchange and the service-ticket exchange are separate operations. Audit events 4768 and 4769 record requests for those ticket types when the applicable audit settings are enabled. Starting with the January 14, 2025 cumulative security update, Windows Server 2016 and later can emit a revised 4768 schema. Normalize event versions before comparing fields across domain controllers. In a fictional dataset, distinguish a normal ticket request from an unexplained anomaly; do not treat a ticket event by itself as proof of credential theft.

**Question:** A SIEM parser expects an older 4768 schema. Why could an updated DC appear to have missing values?

**Answer:** The event schema and parser may differ; verify build, event version, raw record and normalization before interpreting absence.

- [Event 4768 and schema changes](https://learn.microsoft.com/windows/security/threat-protection/auditing/event-4768)
- [Advanced audit policy](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration)

### LDAP signing — Signing versus channel binding

LDAP signing protects integrity, TLS protects the transport, and channel binding connects a supported TLS-protected authentication exchange to its channel. These are related but not interchangeable protections. Microsoft documents stronger LDAP signing defaults for new Windows Server 2025 deployments; an upgrade can preserve earlier policy. Inventory the actual effective settings and business dependencies rather than judging the environment by the OS version alone.

**Question:** Two fictional DCs run Server 2025. One is upgraded, the other newly installed. Can you assume their effective signing policies match?

**Answer:** No. Check effective policy and deployment history, then validate normal application compatibility.

- [LDAP signing overview](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing)
- [LDAP channel binding](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-channel-binding)
- [Group Policy and upgrade behavior](https://learn.microsoft.com/en-us/windows-server/identity/manage-ldap-signing-group-policy)

### Windows LAPS — Legacy versus native Windows LAPS

Windows LAPS supports managed local-account password backup. AD storage protection includes directory permissions and optional encryption in supported configurations. Legacy emulation mode follows older policy and does not provide native password encryption or password history. Therefore identify the actual deployment mode, directory destination, authorized readers and rotation evidence. A rotation record is sufficient for this exercise; never collect password values.

**Question:** A team reports that every endpoint runs modern Windows. Does this prove native encrypted Windows LAPS is deployed?

**Answer:** No. Verify policy, mode, storage destination, supported settings and evidence of rotation.

- [Windows LAPS overview](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview)
- [Windows LAPS architecture](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-concepts-overview)

### Certificate mapping — Version-aware certificate authentication

A certificate can be correctly signed and still fail identity mapping. Microsoft's KB5014754 describes stronger certificate-to-account mapping requirements; in Full Enforcement mode, authentication is denied if the certificate cannot meet strong-mapping criteria. Review installed updates and applicable mapping policy before using historical findings. Do not weaken enforcement to reproduce an old lab. Retest normal authorized certificate-based sign-in with PKI and directory owners.

**Question:** An old assessment labels a template risky, but a current authorized authentication test fails. What does that establish?

**Answer:** Only the observed failure in that test context. Review template exposure and mapping requirements independently; do not claim either compromise or complete remediation from one result.

- [KB5014754](https://support.microsoft.com/help/5014754)
- [Windows hardening timeline](https://support.microsoft.com/en-us/servicing/os/windows/2024/02/latest-windows-hardening-guidance-and-key-dates)

### Entra access policy — Verify effective Conditional Access

The presence of a policy does not establish its enforcement. Use sign-in details to distinguish applied policy decisions, report-only results, device context and the requested resource. Multiple policies may be evaluated for one sign-in. Review exclusions and emergency access before approved enforcement. In a synthetic dataset record policy state, user or workload type, result and the business requirement rather than counting policies.

**Question:** A report-only policy predicts a block. Does this establish that the access attempt was blocked?

**Answer:** No. The predicted decision is not an enforced block. Review the actual sign-in outcome and other applied policies.

- [Sign-in activity details](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-in-log-activity-details)
- [Conditional Access activity logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/how-to-view-applied-conditional-access-policies)
- [Insights and reporting workbook](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)

### Workload Conditional Access — Workload policy verification

User-based authentication policy does not establish workload identity coverage. Workload Conditional Access has its own supported identity types, policy scope and license requirements. Microsoft documents service principal sign-in logs and report-only evaluation for supported workload policies. Compare the intended service identity with the actual policy assignment and resource behavior. Keep configuration testing limited to the approved test tenant.

**Question:** A user MFA policy is enforced for all employees. Does that prove an application-only service principal is governed by it?

**Answer:** No. Workload authorization and applicable workload policy must be assessed separately.

- [Conditional Access for workload identities](https://learn.microsoft.com/azure/active-directory/conditional-access/workload-identity)
- [Conditional Access reporting](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)
