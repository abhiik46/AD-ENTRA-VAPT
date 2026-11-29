# AD identity risk graph studio

Original learning graph: 24 concept nodes and 32 undirected, labeled architectural or control relationships. This is not a real environment graph, reachability calculator or operational exploitation sequence. Each node contains technical context, risk, evidence, detection, remediation and a synthetic exercise. Sources were consulted for the defensive content. The Serioton AD-Tools README was reviewed for topic organization and tool isolation recommendations; no offensive tool usage or install commands were copied. Find My Attack Path could not be retrieved, so no comparative claims are made.

[Open graph studio HTML](ad-graph.html)

## Foundation

### Forest & domains

**How it works:** An AD forest shares schema and configuration; domains partition directory data and administrative scope. A domain is not an independent security boundary within its forest.

**Risk:** A compromised identity control plane can affect trust across the forest.

**Evidence:** Approved forest and domain inventory, owners, topology and business boundaries.

**Detection:** Monitor changes to forest configuration and privileged directory administration.

**Hardening and retest:** Protect all identity control-plane assets, separate administration and document recovery scope.

**Exercise:** Draw a fictional two-domain forest and verify both domains are represented in an approved inventory.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/02-directory.md)

### DNS & time

**How it works:** AD service discovery uses DNS records; reliable time supports Kerberos authentication. DNS and time are operational dependencies rather than authorization controls.

**Risk:** Misconfigured dependencies can cause failures and impair visibility; unexpected changes may indicate tampering.

**Evidence:** Resolver configuration, domain service records, approved time source and clock status.

**Detection:** Review DNS configuration changes and time synchronization errors.

**Hardening and retest:** Restrict DNS administration, maintain approved resolvers and monitor time health.

**Exercise:** In an isolated lab compare expected DNS service records and time source to client observations.

[Official reference](https://learn.microsoft.com/en-us/defender-for-identity/investigate-domain) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Domain controllers

**How it works:** DCs host directory and authentication services. Their integrity is foundational to domain trust.

**Risk:** Unauthorized DC administration or integrity loss can affect many identities and services.

**Evidence:** DC inventory, build, patch, protected administrative access and backup records.

**Detection:** Correlate DC integrity alerts, privileged logons and directory change audit.

**Hardening and retest:** Treat DCs as identity control-plane assets with dedicated administration and tested recovery.

**Exercise:** Review a fictional DC baseline and identify missing integrity and recovery evidence.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

### Directory replication

**How it works:** Replication distributes directory data and changes between authorized DCs. Topology and schedule affect consistency.

**Risk:** Unexpected replication permissions or integrity failures can undermine directory confidentiality or consistency.

**Evidence:** Approved replication principals, topology, health summary and change records.

**Detection:** Review unexpected replication-related activity and replication errors with appropriate auditing.

**Hardening and retest:** Restrict replication privileges to justified principals and monitor directory health.

**Exercise:** Compare two synthetic replication summaries and classify a missing result as unknown.

[Official reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

## Authentication

### Kerberos

**How it works:** Kerberos uses a KDC to issue tickets for authentication. The resource still evaluates authorization separately.

**Risk:** Weak account protection, legacy configuration or compromised authentication infrastructure can undermine ticket assurance.

**Evidence:** Supported encryption policy, time health, account governance and normal ticket-request logs.

**Detection:** Review event 4768 and 4769 in context; event versions and auditing vary.

**Hardening and retest:** Maintain supported encryption, protect privileged and service identities, and investigate anomalies.

**Exercise:** Explain a normal test sign-in using fictional ticket-request records without extracting ticket material.

[Official reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### NTLM & legacy auth

**How it works:** NTLM is a challenge-response family. Its continued use often reflects application or device dependencies.

**Risk:** Legacy authentication can weaken assurance and complicate enforcement of modern controls.

**Evidence:** Approved NTLM dependency inventory, applicable policy and authentication audit.

**Detection:** Review NTLM-related audit and unexpected legacy authentication usage.

**Hardening and retest:** Reduce unnecessary use through staged compatibility testing and supported alternatives.

**Exercise:** Classify three fictional applications by known or unknown NTLM dependency.

[Official reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### LDAP signing

**How it works:** LDAP accesses directory data. Signing protects message integrity; TLS protects transport confidentiality; channel binding is a distinct assurance mechanism.

**Risk:** Weak or incompatible configurations can expose directory communications or interrupt legitimate services.

**Evidence:** OS build, resultant LDAP signing and channel-binding policy, and dependency inventory.

**Detection:** Review LDAP audit and compatibility failures; verify logging configuration first.

**Hardening and retest:** Apply supported settings after testing dependencies and record exceptions.

**Exercise:** Compare an approved policy baseline against fictional resultant policy evidence.

[Official reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

### SMB integrity

**How it works:** SMB supports file and resource sharing. Signing provides integrity and encryption provides confidentiality.

**Risk:** Inadequate protection or excessive resource permissions may expose data or undermine trust.

**Evidence:** Client and server signing configuration, approved shares, access matrix and build.

**Detection:** Review unexpected share access and configuration changes using available audit.

**Hardening and retest:** Apply supported signing and encryption requirements, and restrict share and file permissions.

**Exercise:** Compare synthetic client and server signing records; explain why signing is not authorization.

[Official reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

## Governance

### User lifecycle

**How it works:** User accounts represent people or designated functions. Ownership, lifecycle and authentication policy are separate controls.

**Risk:** Obsolete, shared or poorly governed accounts increase unauthorized access risk.

**Evidence:** Current owner, account status, business purpose, access review and authentication policy.

**Detection:** Review account creation, enablement, disablement and unexpected authentication events.

**Hardening and retest:** Implement joiner-mover-leaver controls and separate privileged identities.

**Exercise:** Classify fictional accounts as active, obsolete or insufficient evidence.

[Official reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/10-governance.md)

### Groups & membership

**How it works:** Groups collect entitlements. Nested membership means direct and effective membership can differ.

**Risk:** Unjustified privileged membership can undermine least privilege and accountability.

**Evidence:** Approved access requests, direct and effective membership and group owners.

**Detection:** Review group-change events 4728, 4732 and 4756 as applicable to scope.

**Hardening and retest:** Recertify privileged access, remove obsolete grants via approved changes and verify normal service.

**Exercise:** Compare fictional approval records with membership evidence and explain one discrepancy.

[Official reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/04-ad-assessment.md)

### Directory ACLs

**How it works:** A security descriptor governs access to an object. Ownership, inheritance, allow and deny entries and context affect effective rights.

**Risk:** Excessive delegated administration can weaken directory-object integrity.

**Evidence:** Approved delegation, object owner, ACL and effective-permission assessment.

**Detection:** Review changes to sensitive objects and their security descriptors; audit coverage varies.

**Hardening and retest:** Limit delegated rights to business need, review inheritance and test authorized operations.

**Exercise:** Explain why a single permission entry does not establish effective access.

[Official reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/04-ad-assessment.md)

### Group Policy

**How it works:** GPOs centralize settings. Links, filtering and processing determine which settings apply.

**Risk:** Unauthorized policy changes can affect many systems; a configured policy may not actually apply.

**Evidence:** GPO ownership, links, approved changes, filtering and resultant policy.

**Detection:** Review directory and policy-change records together with endpoint telemetry.

**Hardening and retest:** Restrict policy administration, maintain approved baselines and validate resultant policy.

**Exercise:** Use the academy's harmless test GPO lab to compare intended and actual settings.

[Official reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

### Service accounts

**How it works:** Service identities support applications and scheduled workloads. Their lifecycle differs from human user accounts.

**Risk:** Unowned or overprivileged service identities create long-lived exposure and recovery dependencies.

**Evidence:** Service owner, approved scope, credential rotation metadata and usage records.

**Detection:** Monitor unusual usage and unauthorized account or privilege changes.

**Hardening and retest:** Prefer supported managed service identity mechanisms and least privilege; validate service continuity.

**Exercise:** Assign owners and review dates to a fictional service-account inventory.

[Official reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/10-governance.md)

### Windows LAPS

**How it works:** Windows LAPS manages local administrator password rotation and backup according to configured policy.

**Risk:** Inconsistent rotation coverage or overly broad access to stored credentials can undermine endpoint security.

**Evidence:** Policy coverage, authorized readers, rotation metadata and inventory; no secret values needed.

**Detection:** Review policy and authorization changes plus applicable LAPS operational events.

**Hardening and retest:** Use current supported policy, restrict readers and verify rotation evidence.

**Exercise:** Classify fictional devices using rotation metadata only.

[Official reference](https://attack.mitre.org/mitigations/M1043/) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

## PKI

### Certification authority

**How it works:** A CA issues signed certificates under its policy. CA host integrity, key custody and trust lifecycle matter independently.

**Risk:** Loss of CA integrity can undermine relying-party trust and may require coordinated recovery.

**Evidence:** CA inventory, approved administrators, certificate chain, key custody and audit settings.

**Detection:** Correlate CA administrative changes and issuance events with approved requests.

**Hardening and retest:** Protect CA infrastructure as a critical identity service and rehearse supported recovery.

**Exercise:** Inspect a fictional CA inventory and identify missing ownership or audit evidence.

[Official reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

### Certificate templates

**How it works:** Templates describe issuance policy, intended purposes and enrollment requirements. A published template has a business purpose and owner.

**Risk:** Unjustified certificate policy or administration can weaken identity assurance.

**Evidence:** Template inventory, owner, approved purposes, issuance requirements and enrollment population.

**Detection:** Review template and CA configuration changes; correlate issuance records with approved activity.

**Hardening and retest:** Restrict unnecessary template control, preserve normal enrollment and verify approved fixes.

**Exercise:** Compare an ordinary test template to a fictional employee authentication requirement.

[Official reference](https://learn.microsoft.com/en-ie/defender-for-identity/security-assessment) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

### Certificate mapping

**How it works:** A relying party maps a certificate to an identity under applicable trust and mapping policy. Issuance is not proof of successful logon.

**Risk:** Outdated mapping assumptions may lead to incorrect risk judgments or weak identity assurance.

**Evidence:** DC build and update records, mapping configuration and normal certificate-authentication evidence.

**Detection:** Review authentication events and certificate mapping errors in their version-specific context.

**Hardening and retest:** Follow current Microsoft certificate mapping guidance and test legitimate authentication after changes.

**Exercise:** Distinguish a valid certificate, a trusted chain and successful identity mapping in a synthetic example.

[Official reference](https://support.microsoft.com/help/5014754) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

## Protection

### Privileged workstations

**How it works:** Dedicated administrative workstations isolate privileged operations from ordinary browsing and productivity activity.

**Risk:** Shared administrative contexts can undermine the intended separation of trust and credentials.

**Evidence:** Approved admin device inventory, access policy, endpoint baseline and owner.

**Detection:** Review unexpected privileged sign-ins and device compliance changes.

**Hardening and retest:** Use protected administration, dedicated identities and hardened management endpoints.

**Exercise:** Draw a fictional admin workflow and identify approved device and role boundaries.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

### ITDR & telemetry

**How it works:** Identity detection and response combines authentication, directory, endpoint and cloud activity in context.

**Risk:** Incomplete visibility can hide unauthorized changes; a single alert is not evidence of confirmed compromise.

**Evidence:** Audit policy, sensor coverage, central ingestion, retention and benign test events.

**Detection:** Correlate actor, target, time, source, result and change approval; preserve uncertainty.

**Hardening and retest:** Validate telemetry through normal test events and documented response playbooks.

**Exercise:** Build a timeline using five fictional records and distinguish fact from inference.

[Official reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

### Forest recovery

**How it works:** Supported recovery requires known-good backups, dependency planning and verified restoration of identity services.

**Risk:** A successful backup job alone does not establish recoverability or trust.

**Evidence:** Protected backup inventory, restore-test evidence, owners and recovery objectives.

**Detection:** Review changes to backup administration and restoration readiness.

**Hardening and retest:** Isolate recovery authority and test supported restore procedures in a dedicated environment.

**Exercise:** Create a synthetic recovery acceptance checklist for DNS, replication and normal logon.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

## Hybrid

### Entra synchronization

**How it works:** Connect Sync and Cloud Sync transfer configured identity attributes; synchronization and authentication are distinct functions.

**Risk:** Unprotected sync infrastructure or unclear source authority can undermine hybrid governance.

**Evidence:** Sync inventory, ownership, scope, health and protected administrative access.

**Detection:** Review sync configuration changes and identity audit for approved activity.

**Hardening and retest:** Protect sync systems as identity infrastructure and verify independent cloud administration.

**Exercise:** Map a fictional on-premises OU to a test tenant scope without provisioning or changing a real tenant.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/HYBRID-RECOVERY.md)

### AD FS & federation

**How it works:** Federation allows relying parties to trust identity assertions from an identity provider. Signing and configuration integrity are essential.

**Risk:** A compromised identity provider can undermine downstream authentication assurance.

**Evidence:** Federation design, key custody, approved trust configuration and service health.

**Detection:** Monitor unauthorized federation configuration changes and anomalous sign-in activity.

**Hardening and retest:** Protect federation administration and coordinate provider-supported recovery.

**Exercise:** Explain why restoring an application does not establish restored federation trust.

[Official reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/08-hybrid.md)

### Entra access policy

**How it works:** Conditional Access evaluates scoped sign-in signals and applies grant requirements; report-only policy does not enforce access.

**Risk:** Unjustified policy exclusions or incomplete coverage can weaken cloud assurance.

**Evidence:** Policy state, targets, exclusions, sign-in results and emergency access design.

**Detection:** Review risky sign-ins and policy change audit, subject to licensing and collection.

**Hardening and retest:** Use strong authentication and approved staged policy deployment.

**Exercise:** Classify a synthetic report-only policy against an enforcement requirement.

[Official reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

### App & workload identities

**How it works:** A service principal represents an application in a tenant. Application permissions and delegated permissions are distinct.

**Risk:** Unjustified grants or unowned applications can create durable access beyond a user session.

**Evidence:** Application ownership, consent inventory, credential expiry metadata and resource audit.

**Detection:** Review app permission changes, workload sign-ins and unauthorized credential changes.

**Hardening and retest:** Require ownership and least privilege; revoke unauthorized grants through approved response.

**Exercise:** Compare a fictional application permission record to a stated business purpose.

[Official reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

## Research references
- [Serioton AD-Tools](https://github.com/seriotonctf/AD-Tools)
- [Find My Attack Path (not retrievable)](https://findmyattackpath.vercel.app/#doc=readme-start-here)
