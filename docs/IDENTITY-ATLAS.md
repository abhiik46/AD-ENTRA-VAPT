# Identity exposure visual atlas

12 original conceptual maps, 48 learning nodes and 36 labeled relationships. These are trust and defensive assessment diagrams, not executable attack chains or a graph of actual tenant permissions. All examples are fictional. Relationship labels describe architectural dependencies, not a proof of attacker reachability. The evidence checklist is self-reported, not an automated assessment.

[Open interactive atlas source](../docs/identity-atlas.html) · [Incident index](../case-studies/REAL-WORLD-INDEX.md)

## Reference and attribution
The requested [Find My Attack Path site](https://findmyattackpath.vercel.app/#doc=readme-start-here) could not be retrieved during research. Its exact design and missing topics could not be verified. The following atlas is original and uses independently reviewed Microsoft exposure-management and governance references.

- [Microsoft exposure graph and choke points](https://learn.microsoft.com/en-us/security-exposure-management/enterprise-exposure-map)
- [Microsoft exposure path overview](https://learn.microsoft.com/en-us/security-exposure-management/work-attack-paths-overview)
- [Entra secure architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices)
- [Entra role best practices](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices)
- [Entra governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

## AD authentication & directory services

AD DS — Understand how identity, authentication, directory policy and applications depend on one another.

### User & device (Principal)
An account and its device are different security objects. A successful sign-in does not prove device health.

**Evidence:** Account owner, device inventory, authorized logon evidence.

**Control and retest:** Verify ownership and device posture; use ordinary test sign-in.

**Relationship to next component:** Identity assertion.

### Authentication (Trust)
Kerberos and other supported authentication mechanisms establish identity; authorization is evaluated separately.

**Evidence:** DNS and clock health, authentication policy, relevant audit records.

**Control and retest:** Review supported protocol settings and monitor authentication failures.

**Relationship to next component:** Policy context.

### Directory policy (Control)
AD groups and policy represent approved access and configuration decisions.

**Evidence:** Approved group roster, effective policy, change history.

**Control and retest:** Reconcile policy with intended access and test an ordinary account.

**Relationship to next component:** Authorized resource access.

### Business service (Asset)
A file or application service evaluates access in its own context.

**Evidence:** Resource owner, approved access matrix, normal access test.

**Control and retest:** Verify resource permissions and remove obsolete access through change control.

[Study guide](../cheatsheets/AD-OPERATIONS.md) · Related incident: CS-031 (see incident index; relationship is educational, not a reconstruction).

## Directory permissions & group governance

AD DS — Learn the distinction between membership, administrative delegation and effective permissions.

### Account owner (Principal)
A business owner approves access based on job function.

**Evidence:** Owner record and current job purpose.

**Control and retest:** Recertify access when role changes.

**Relationship to next component:** Access approval.

### Group membership (Trust)
A group represents an entitlement set; nesting can alter effective membership.

**Evidence:** Direct and effective membership reports; approved access requests.

**Control and retest:** Reconcile approved and actual membership.

**Relationship to next component:** Permission scope.

### Directory ACL (Control)
An ACL describes object access; effective rights depend on the full security descriptor and context.

**Evidence:** Authorized ACL review, inheritance and owner records.

**Control and retest:** Restrict unnecessary administrative rights and verify normal operations.

**Relationship to next component:** Object protection.

### Directory object (Asset)
Sensitive directory objects require accountable administration and monitored changes.

**Evidence:** Object owner, change approvals and audit.

**Control and retest:** Validate approved changes and access restrictions.

[Study guide](../textbook/04-ad-assessment.md) · Related incident: CS-030 (see incident index; relationship is educational, not a reconstruction).

## Certificate trust & issuance

AD CS — Understand certificate issuance, relying-party validation and ownership without conflating a certificate with account access.

### Enrollment identity (Principal)
A requester has a defined business identity and approved certificate purpose.

**Evidence:** Approved requester population and enrollment records.

**Control and retest:** Confirm ownership and enrollment eligibility.

**Relationship to next component:** Enrollment policy.

### Template policy (Control)
A template defines certificate purposes and issuance requirements.

**Evidence:** Published template inventory, approved purpose, owner and issuance policy.

**Control and retest:** Reconcile template settings against business requirements.

**Relationship to next component:** Issuance.

### Certification authority (Trust)
A CA issues signed certificates according to its policy; private key custody is critical.

**Evidence:** CA inventory, audit configuration, certificate chain and patch records.

**Control and retest:** Protect CA administration and key custody; verify supported updates.

**Relationship to next component:** Trust validation.

### Relying service (Asset)
A relying party checks trust, purpose and identity mapping before granting access.

**Evidence:** Normal authentication evidence, mapping policy and service owner.

**Control and retest:** Test normal enrollment and authentication after approved changes.

[Study guide](../textbook/ADCS-FIELD-GUIDE.md) · Related incident: CS-027 (see incident index; relationship is educational, not a reconstruction).

## Protocol integrity: LDAP, SMB & NTLM

AD DS — Distinguish signing, encrypted transport and authentication assurances.

### Managed client (Principal)
A managed endpoint communicates with directory and resource services.

**Evidence:** OS build, device inventory and configuration baseline.

**Control and retest:** Maintain supported versions and approved baselines.

**Relationship to next component:** Client baseline.

### Protocol policy (Control)
Signing and channel protection are distinct controls; defaults vary by release and upgrade history.

**Evidence:** Resultant LDAP and SMB policy, compatibility inventory.

**Control and retest:** Review requirements and stage compatibility tests.

**Relationship to next component:** Service requirements.

### Service endpoint (Trust)
A service validates requests using its supported protocol and configuration.

**Evidence:** Service owner, endpoint settings and audit coverage.

**Control and retest:** Apply supported protections after dependency review.

**Relationship to next component:** Telemetry.

### Audit evidence (Asset)
Collected records support validation but are not proof of absence of abuse.

**Evidence:** Event collection and normal test records.

**Control and retest:** Verify ingestion and retain evidence appropriately.

[Study guide](../cheatsheets/AUTHENTICATION-REFERENCE.md) · Related incident: CS-037 (see incident index; relationship is educational, not a reconstruction).

## Conditional Access & user sign-in

Entra ID — Separate authentication, policy evaluation and application authorization.

### User & device (Principal)
The sign-in context includes user and device signals; these are not interchangeable.

**Evidence:** Test-user registration and managed device status.

**Control and retest:** Maintain strong authentication and device governance.

**Relationship to next component:** Sign-in context.

### Entra identity (Trust)
The identity provider evaluates authentication and relevant risk context.

**Evidence:** Sign-in records, authentication method policy and identity risk coverage.

**Control and retest:** Review sign-in evidence and approved authentication methods.

**Relationship to next component:** Policy evaluation.

### Conditional Access (Control)
Policies evaluate scoped access conditions; report-only does not enforce a grant decision.

**Evidence:** Policy state, scope, exclusions and sign-in evaluation.

**Control and retest:** Test policy coverage in an approved test tenant.

**Relationship to next component:** Access decision.

### Cloud application (Asset)
Resource authorization remains separate from identity authentication.

**Evidence:** App owner, assignments and resource activity.

**Control and retest:** Verify least privilege and normal authorized access.

[Study guide](../cheatsheets/ENTRA-POLICY.md) · Related incident: CS-016 (see incident index; relationship is educational, not a reconstruction).

## OAuth & application identity

Entra ID — Explain the difference between app registration, service principal, consent and API authorization.

### Application owner (Principal)
An accountable owner manages the application lifecycle and approved purpose.

**Evidence:** Owner inventory and business justification.

**Control and retest:** Assign active owners and review obsolete applications.

**Relationship to next component:** Ownership.

### Application identity (Trust)
A service principal represents an application in a tenant; authentication is distinct from its permissions.

**Evidence:** App registration and enterprise application records.

**Control and retest:** Review credential metadata and lifecycle policy without exposing secrets.

**Relationship to next component:** Authorization policy.

### Consent & permissions (Control)
Delegated and application permissions have different authorization contexts.

**Evidence:** Approved consent record and permission inventory.

**Control and retest:** Reconcile grants with business purpose and test approved changes.

**Relationship to next component:** Resource decision.

### API resource (Asset)
The resource validates intended audience and authorizes requests for its own scope.

**Evidence:** Resource access audit and approved API requirements.

**Control and retest:** Verify expected permissions and normal app function.

[Study guide](../cheatsheets/WORKLOAD-IDENTITY.md) · Related incident: CS-002 (see incident index; relationship is educational, not a reconstruction).

## Privileged access & PIM

Entra ID — Understand eligibility, activation, active assignment and scope.

### Administrator (Principal)
Privileged work should have a dedicated identity and approved business purpose.

**Evidence:** Admin roster, owner and role justification.

**Control and retest:** Separate daily-use and administrative identities.

**Relationship to next component:** Eligibility.

### Role eligibility (Trust)
Eligibility does not necessarily mean an active privileged assignment.

**Evidence:** Eligible and active assignment inventory.

**Control and retest:** Review expiry and business need.

**Relationship to next component:** Policy requirements.

### Activation policy (Control)
PIM can apply time limits, approval and authentication requirements depending on configuration.

**Evidence:** Activation settings and approved test activation audit.

**Control and retest:** Validate role-specific requirements and alerting.

**Relationship to next component:** Scoped administration.

### Administrative plane (Asset)
Directory roles and Azure resource RBAC have distinct permission scopes.

**Evidence:** Role definitions, scope and change history.

**Control and retest:** Verify minimal scope and protected emergency access.

[Study guide](../textbook/10-governance.md) · Related incident: CS-006 (see incident index; relationship is educational, not a reconstruction).

## Non-human & workload identities

Entra ID — Compare managed identity governance with application-based credentials.

### Workload owner (Principal)
Each workload needs an accountable owner and documented business purpose.

**Evidence:** Application inventory, owner and service lifecycle.

**Control and retest:** Review inactive and unowned workloads.

**Relationship to next component:** Lifecycle ownership.

### Workload identity (Trust)
A managed identity or service principal represents a workload, not a human session.

**Evidence:** Identity type, supported authentication and lifecycle metadata.

**Control and retest:** Prefer supported managed identities or federation where appropriate.

**Relationship to next component:** Access governance.

### Permission boundary (Control)
Resource permissions must be justified independently of the credential type.

**Evidence:** Role and consent inventory; approved purpose.

**Control and retest:** Remove unjustified grants through approved regression testing.

**Relationship to next component:** Resource scope.

### Cloud resource (Asset)
The resource authorizes requests and generates activity records where supported.

**Evidence:** Resource access and activity audit.

**Control and retest:** Validate least privilege and monitor abnormal access.

[Study guide](../cheatsheets/WORKLOAD-IDENTITY.md) · Related incident: CS-019 (see incident index; relationship is educational, not a reconstruction).

## Synchronization & federation boundaries

Hybrid — Learn how directory source authority and authentication method differ.

### On-premises directory (Principal)
AD holds authoritative attributes for synchronized identities in configured scope.

**Evidence:** Source authority, scope and directory owners.

**Control and retest:** Review approved synchronization population.

**Relationship to next component:** Source authority.

### Sync service (Trust)
Synchronization transfers selected attributes; it is not itself a universal authentication mechanism.

**Evidence:** Agent or server inventory, sync health and ownership.

**Control and retest:** Protect administrative access and monitor changes.

**Relationship to next component:** Architecture context.

### Authentication design (Control)
PHS, PTA and federation have distinct dependencies and security requirements.

**Evidence:** Configured authentication method, service health and trust documentation.

**Control and retest:** Review supported design and separate privileged administration.

**Relationship to next component:** Cloud identity assurance.

### Entra tenant (Asset)
Cloud identities and resources have their own roles, policy and recovery requirements.

**Evidence:** Cloud roles, sign-ins and emergency access evidence.

**Control and retest:** Validate independent cloud recovery and policy coverage.

[Study guide](../cheatsheets/HYBRID-RECOVERY.md) · Related incident: CS-023 (see incident index; relationship is educational, not a reconstruction).

## Identity recovery & resilience

Hybrid — Map operational dependencies required to restore trustworthy identity services.

### Recovery owner (Principal)
Incident and recovery authorities must be identified before an outage.

**Evidence:** Escalation plan and approved responsibilities.

**Control and retest:** Rehearse incident coordination.

**Relationship to next component:** Recovery authorization.

### Protected backups (Trust)
Backup creation does not prove recoverability; independent restore evidence matters.

**Evidence:** Backup integrity, isolation and restore-test records.

**Control and retest:** Test supported recovery in an isolated environment.

**Relationship to next component:** Restore evidence.

### Recovery validation (Control)
DNS, replication, normal authentication and certificate services require separate checks.

**Evidence:** Recovery test criteria, timestamps and results.

**Control and retest:** Record expected and actual service behavior.

**Relationship to next component:** Acceptance.

### Restored services (Asset)
Recovered services need independent trust and acceptance evidence.

**Evidence:** Owner sign-off and residual risk record.

**Control and retest:** Do not declare recovery before validation.

[Study guide](../labs/PRACTICAL-WORKBOOK.md) · Related incident: CS-024 (see incident index; relationship is educational, not a reconstruction).

## ITDR evidence & incident investigation

Operations — Correlate identity observations without mistaking a graph relationship for confirmed compromise.

### Identity activity (Principal)
A logon, group change or app event is an observation in a defined context.

**Evidence:** Actor, target, timestamp, outcome and source.

**Control and retest:** Preserve event context and distinguish approved changes.

**Relationship to next component:** Event collection.

### Telemetry (Trust)
Audit and forwarding determine which activity is visible.

**Evidence:** Audit policy, collection coverage and retention.

**Control and retest:** Validate collection with normal test events.

**Relationship to next component:** Correlation.

### Investigation (Control)
Analysts compare observations with approved activity and alternative explanations.

**Evidence:** Correlated records, change tickets and confidence notes.

**Control and retest:** Document facts, inferences and unknowns separately.

**Relationship to next component:** Evidence-based decision.

### Response decision (Asset)
Containment and closure require scope, authorization and validated evidence.

**Evidence:** Response approval, owner and retest evidence.

**Control and retest:** Coordinate response and record actual outcomes.

[Study guide](../cheatsheets/DETECTION-EVIDENCE.md) · Related incident: CS-034 (see incident index; relationship is educational, not a reconstruction).

## Exposure management & remediation

Operations — Turn a configuration observation into a measurable and accountable control improvement.

### Asset inventory (Principal)
Identify critical assets, owners and assessment boundaries before prioritizing.

**Evidence:** Approved inventory and business criticality.

**Control and retest:** Resolve ownership and scope gaps.

**Relationship to next component:** Scope.

### Control evidence (Trust)
Scanner output is a hypothesis until compared against authoritative configuration.

**Evidence:** Tool version, dated evidence and expected baseline.

**Control and retest:** Cross-check findings and mark unavailable evidence unknown.

**Relationship to next component:** Validation.

### Remediation plan (Control)
Risk priority depends on business impact, confidence and compensating controls.

**Evidence:** Owner, approved change, test and rollback.

**Control and retest:** Prioritize validated issues and require change approval.

**Relationship to next component:** Retest.

### Verified closure (Asset)
A ticket closed administratively is not the same as verified control effectiveness.

**Evidence:** Independent retest and residual risk acceptance.

**Control and retest:** Close only after evidence or formal risk acceptance.

[Study guide](../assessment/ENTERPRISE-PRACTICUM.md) · Related incident: CS-054 (see incident index; relationship is educational, not a reconstruction).