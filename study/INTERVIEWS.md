# Identity security interviews

[Interactive interview studio](../docs/library.html#interview-studio) · [Flashcard Studio](../docs/library.html#flashcards)

The flashcard deck reuses 56 graph knowledge checks and all 30 interview follow-ups. Review due cards by domain, reveal answers, and rate recall to schedule practice.

Practice explaining mechanisms, decision-making, evidence, and trade-offs. All cases are fictional and original; no live intrusion or lab execution is implied. The requested [ExplainTheHack lesson](https://explainthehack.com/lessons/kerberoasting) could not be retrieved directly. Indexed descriptions of its teaching approach informed the three-audience structure; technical research comes from the Microsoft and MITRE references below.

## Kerberoasting: service identity risk

**AD DS · Advanced**

**Scenario:** A SOC analyst reports 240 successful 4769 events in ten minutes from an employee workstation. Several target long-lived service accounts; one ticket uses RC4. No endpoint evidence of credential compromise is available.

**Question:** What is Kerberoasting, why can legitimate Kerberos traffic resemble it, and how would you decide whether to escalate?

### Mechanism
Kerberoasting targets the confidentiality of service-account credentials through encrypted Kerberos service-ticket material. Ticket requests are normal operations, so the protocol activity is not itself proof of theft. The ticket is protected using a service-account key; the strength and lifecycle of that key matter. RC4 makes offline guessing more feasible, but AES is not a complete defense against weak passwords. Authentication and resource authorization remain separate.

**Concept diagram:** Client authentication → KDC service-ticket issuance → Service account assurance → Resource authorization

### Model interview answer
I would treat this as a high-priority hypothesis, not confirmed compromise. I would compare 4769 volume, requesting identity, source, targeted services and encryption type against normal application behavior, check the audit schema and correlate with endpoint and resource activity. I would assess service-account privilege, ownership and credential lifecycle without obtaining passwords. If the evidence supports exposure, I would coordinate service-owner containment, rotation and least privilege, validate normal application behavior, and plan RC4 retirement using current Microsoft guidance.

### Stakeholder explanation
A normal ticket request may look suspicious in bulk. The business risk is the potential exposure of service identities, particularly those with excessive privileges. We need corroboration before calling this a breach.

### Report language
Potential service-account credential exposure: anomalous ticket-request pattern observed; credential acquisition not established. Preserve dated DC and endpoint evidence, verify account criticality and owner, and retest service identity controls after approved remediation.

### Follow-ups
- **Does RC4 0x17 prove Kerberoasting?** No. Legacy services may legitimately use RC4; encryption type is one signal alongside request patterns and context.
- **Does AES eliminate the underlying risk?** No. Key strength, service-account privilege and lifecycle still matter. AES increases resistance relative to RC4 but does not make weak passwords safe.
- **Why is the 2026 RC4 guidance relevant?** CVE-2026-20833 changes KDC service-ticket encryption behavior. Check the installed updates, actual enforcement state and compatibility evidence rather than assuming historical defaults apply.

### Self-assessment
- [ ] Distinguish normal ticket issuance from credential compromise.
- [ ] Explain service-account key strength and privilege.
- [ ] Correlate 4769 with endpoint evidence and normal baseline.
- [ ] Recommend controlled remediation and compatibility retest.

### References
- [MITRE Kerberoasting](https://attack.mitre.org/techniques/T1558/003/)
- [Microsoft RC4 detection](https://learn.microsoft.com/en-us/windows-server/security/kerberos/detect-remediate-rc4-kerberos)
- [Microsoft CVE-2026-20833 guidance](https://support.microsoft.com/en-us/servicing/os/windows/2025/11/how-to-manage-kerberos-kdc-usage-of-rc4-for-service-account-ticket-issuance-changes-related-to-cve-2)

[Related graph concept](../docs/ad-graph.html#kerberos)

---

## AS-REP roasting versus Kerberoasting

**AD DS · Intermediate**

**Scenario:** A posture review identifies a legacy user account with an approved preauthentication exception. A 4768 event includes preauthentication type 0. There is no evidence of unauthorized access.

**Question:** Explain the difference between AS-REP roasting and Kerberoasting. What would you report?

### Mechanism
AS-REP roasting concerns the initial Kerberos exchange when an account does not require preauthentication. Kerberoasting concerns service-ticket material and service-account keys. Both can threaten credential confidentiality, but the affected exchange, account context and relevant telemetry differ. An exception may support a legacy requirement; it is not proof of exploitation.

**Concept diagram:** Account authentication policy → Initial Kerberos exchange → Audit evidence → Account lifecycle

### Model interview answer
I would identify the exception owner, business requirement, account privilege and relevant authentication records. I would examine 4768 in its actual event version and confirm applicable audit coverage. I would report the unsafe or unjustified exception separately from any suspected incident, coordinate removal after compatibility testing, and verify a normal approved sign-in.

### Stakeholder explanation
An older authentication exception may weaken protection of an account. We should confirm whether it is still needed and remove it safely where possible.

### Report language
Preauthentication exception observed for a legacy identity; exploitation is not established. Confirm effective configuration, business approval and authentication evidence. Retest after approved policy change.

### Follow-ups
- **Which events matter?** 4768 and applicable 4771 failure events; verify audit settings and version.
- **Does every account without preauthentication have the same risk?** No. Business criticality, credential strength, privilege and exposure affect impact.
- **Why not simply disable the account?** It could support a necessary service. Coordinate ownership, impact and incident response decisions.

### Self-assessment
- [ ] Separate initial exchange from service-ticket exchange.
- [ ] Explain the exception and evidence limitations.
- [ ] Identify owner and account criticality.
- [ ] Define a safe retest.

### References
- [MITRE AS-REP roasting](https://attack.mitre.org/techniques/T1558/004/)
- [Windows Kerberos audit](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration)

[Related graph concept](../docs/ad-graph.html#preauth)

---

## Delegation: expected service behavior or exposure?

**AD DS · Advanced**

**Scenario:** A web application needs to act on behalf of users to retrieve reports. A directory review identifies an old delegation association with no current owner; the new reporting service has approved documentation.

**Question:** How would you explain Kerberos delegation and assess the old association without breaking the application?

### Mechanism
Delegation is a legitimate way for multi-tier services to act in a user's context. Unconstrained, constrained and resource-based constrained delegation are different trust models. The presence of delegation does not establish an incident. Scope, ownership, service dependencies and effective authorization determine whether a relationship is justified.

**Concept diagram:** User request → Front-end service → Delegated context → Authorized back-end

### Model interview answer
I would inventory the approved application flow, service owners and current directory configuration. I would compare the old association to actual business dependencies and inspect relevant change history. I would not remove every delegation setting blindly. I would agree a scoped change with application owners and retest normal front-end and back-end access.

### Stakeholder explanation
A historical application trust may no longer be needed. We need to remove obsolete trust without interrupting legitimate reporting.

### Report language
Unjustified delegation relationship requires validation. Record scope, owner and dated evidence; remove only after approval and confirm ordinary service functionality.

### Follow-ups
- **Is delegation itself a vulnerability?** No. Its intended purpose and scope must be evaluated.
- **Does a relationship graph prove exploitability?** No. It represents a relationship that needs current independent evidence.
- **How would you validate closure?** Review effective configuration and complete an approved application regression test.

### Self-assessment
- [ ] Distinguish delegation from ordinary authorization.
- [ ] Explain the different delegation models conceptually.
- [ ] Validate business scope and evidence.
- [ ] Protect application continuity.

### References
- [Microsoft constrained delegation](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-constrained-delegation-overview)
- [Directory change auditing](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)

[Related graph concept](../docs/ad-graph.html#delegation)

---

## ACL and privileged group evidence

**AD DS · Advanced**

**Scenario:** A scanner reports excessive directory rights for a helpdesk group. A change ticket approves password assistance in the employee OU, but the report also lists a sensitive object outside that OU.

**Question:** How do you validate an excessive-permission finding and decide severity?

### Mechanism
An ACL entry is not equivalent to effective access. Object type, inheritance, group membership, ownership and the requested operation affect authorization. Approved OU delegation and rights on sensitive control-plane objects need separate review. A scanner's label is a hypothesis until supported by current scope and configuration.

**Concept diagram:** Principal and group → Security descriptor → Effective access → Business requirement

### Model interview answer
I would confirm the group identity, effective memberships, relevant security descriptor, object scope and approved delegation. I would compare the sensitive object rights with the business requirement and investigate changes using applicable directory auditing. I would record confirmed excessive rights and unknowns separately, prioritize by control-plane impact and retest effective authorized access after a scoped correction.

### Stakeholder explanation
Helpdesk needs specific permissions for normal support, not uncontrolled authority over sensitive identity objects. The issue is excess scope, not the existence of helpdesk access.

### Report language
Potential excessive directory delegation outside approved OU scope. Confirm effective permissions and accountable ownership, then restrict unjustified rights with an approved regression test.

### Follow-ups
- **Does a Write permission label establish effective access?** No. The actual security descriptor, inheritance, object and principal context must be reviewed.
- **What does event 5136 prove?** An eligible directory modification was recorded; it does not establish malicious intent or the full impact.
- **Would you assign CVSS immediately?** No. A configuration finding should use the agreed risk method, business impact and evidence confidence.

### Self-assessment
- [ ] Explain effective rights versus a scanner label.
- [ ] Separate approved OU delegation and sensitive scope.
- [ ] Use directory change evidence with context.
- [ ] Define owner and retest.

### References
- [Directory changes audit](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)
- [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

[Related graph concept](../docs/ad-graph.html#acl)

---

## AD CS: certificate issued but authentication fails

**AD CS · Advanced**

**Scenario:** A certificate posture scanner flags a published authentication template. A normal lab enrollment succeeds, but an authorized authentication test fails with a mapping error. The CA and DC patch levels differ.

**Question:** Explain why issuance and authentication are separate, and how you would validate an AD CS finding today.

### Mechanism
AD CS issues certificates under configured policy; the relying service must separately evaluate trust, purpose, identity mapping and authentication requirements. A template exposure and a failed mapping test can coexist. KB5014754 changed certificate-account mapping assurance; current update state matters. A CA request or issuance event does not establish an authenticated session.

**Concept diagram:** Template policy → CA issuance → Certificate trust and mapping → Relying service

### Model interview answer
I would verify the template's published state, intended purpose, approved enrollment and administration, CA configuration and relevant CA/DC updates. I would correlate ordinary enrollment records and mapping results without weakening supported security settings. I would report configuration exposure separately from demonstrated authentication outcome and retest legitimate enrollment and sign-in with PKI owners.

### Stakeholder explanation
The certificate system may have a governance weakness even if one authentication attempt is rejected. We need to validate both issuance policy and the identity checks performed by the relying system.

### Report language
Certificate policy finding requires version-aware validation. A normal certificate was issued, but mapping failed in the test context. Record both observations separately and retest approved configuration and legitimate authentication.

### Follow-ups
- **What is the difference between EKU and identity mapping?** EKU indicates intended certificate use; mapping associates a certificate with an account. Neither alone grants access.
- **Do 4886 and 4887 prove certificate misuse?** No. They record request and issuance when auditing is enabled; authentication requires separate evidence.
- **Should strong mapping be weakened to reproduce an old finding?** No. Assess the actual supported environment and report historical applicability separately.

### Self-assessment
- [ ] Explain template, CA and relying-service roles.
- [ ] Distinguish certificate issuance from authentication.
- [ ] Account for current mapping and patch requirements.
- [ ] Define normal enrollment and authentication retest.

### References
- [Microsoft certificate mapping](https://support.microsoft.com/help/5014754)
- [CA audit guidance](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)
- [Certificate posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

[Related graph concept](../docs/ad-graph.html#mapping)

---

## Replication alerts and domain recovery

**AD DS · Advanced**

**Scenario:** A monitoring alert reports unusual directory replication activity. A writable domain controller has unresolved integrity alerts. The backup team provides successful job records but no recent isolated restore test.

**Question:** What is DCSync at a conceptual level, and why does recovery scope matter?

### Mechanism
DCSync is abuse of directory replication capabilities to access sensitive identity data. Replication is also essential to legitimate DC operation. A replication-related event must be interpreted with the principal, asset, approval, audit coverage and endpoint context. If a writable DC loses integrity, forest-wide trust may be affected; a successful backup job does not prove recoverability.

**Concept diagram:** Replication authority → Directory data confidentiality → Incident scoping → Trusted recovery

### Model interview answer
I would escalate through the incident-response and identity owners, identify observed versus inferred exposure, preserve relevant logs and review authorized replication activity. I would coordinate containment and determine recovery scope using current Microsoft guidance. I would not declare the forest restored merely because authentication works; known-good backup evidence, supported recovery, service validation and owner acceptance are separate.

### Stakeholder explanation
This alert may involve the system that establishes trust for many identities. Recovery needs evidence that identity services are trustworthy, not just online.

### Report language
Unresolved replication and DC integrity alerts require coordinated incident scope review. Confirm data exposure where possible; preserve evidence and obtain supported forest recovery and acceptance plans.

### Follow-ups
- **Does event 4662 prove DCSync?** No. It records eligible directory operations and requires object, access and principal context.
- **Why is backup success not enough?** A successful job does not establish backup integrity or successful restoration.
- **What should be tested after recovery?** DNS, directory replication, ordinary authentication, dependent services and audit coverage, using the approved recovery plan.

### Self-assessment
- [ ] Distinguish legitimate replication from abuse.
- [ ] Explain forest trust and confidentiality impact.
- [ ] Preserve evidence and coordinate incident scope.
- [ ] Distinguish availability from trustworthy recovery.

### References
- [MITRE DCSync](https://attack.mitre.org/techniques/T1003/006/)
- [Microsoft forest recovery](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)

[Related graph concept](../docs/ad-graph.html#replication)

---

## MFA registered, but was it enforced?

**Entra ID · Intermediate**

**Scenario:** A security dashboard shows 100% MFA registration. A sensitive application has a report-only policy predicting a block, while an observed sign-in succeeds.

**Question:** How would you establish effective Conditional Access coverage and explain the discrepancy?

### Mechanism
Registration is enrollment, not enforcement. Conditional Access evaluates policy scope, conditions and grant controls for relevant sign-ins. Report-only decisions are evaluations, not enforced outcomes. Other policies may still apply. Actual access requires review of the relevant resource and sign-in context.

**Concept diagram:** Identity and device signals → Policy evaluation → Grant requirements → Observed resource access

### Model interview answer
I would inspect the actual sign-in details, applicable policies, policy state, user and resource scope, exclusions and authentication strength. I would distinguish registration from enforcement and report observed policy gaps without claiming that all sign-ins lack MFA. I would plan a staged approved test that preserves emergency access.

### Stakeholder explanation
Everyone may be enrolled in MFA while some applications do not require it. We need to measure effective policy coverage, not registration alone.

### Report language
Required access policy is report-only for the observed application context. Confirm applied policies and actual sign-in result; stage approved enforcement with recovery safeguards and retest.

### Follow-ups
- **Does report-only failure mean access was blocked?** No. It describes what that policy would have done.
- **Can one sign-in have multiple policy results?** Yes. Review the combined applied policy context.
- **What about emergency accounts?** Maintain documented independent emergency access and monitoring; review exceptions explicitly.

### Self-assessment
- [ ] Distinguish registration and enforcement.
- [ ] Explain report-only status and overlapping policies.
- [ ] Review actual sign-in and scope.
- [ ] Protect emergency access during changes.

### References
- [Microsoft Conditional Access reporting](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)
- [Emergency access](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)

[Related graph concept](../docs/ad-graph.html#entra)

---

## App-only access after user containment

**Entra ID · Advanced**

**Scenario:** An employee account was disabled after suspicious activity. Audit shows an application consent change, and a business API continues receiving app-only requests. The app owner cannot explain the grant.

**Question:** Why may user containment be insufficient, and how would you review application identity exposure?

### Mechanism
An application registration describes an application; its service principal is the tenant-local identity. Delegated permissions operate with user context, while application permissions can authorize app-only operations independently. Credential lifecycle, permission grants and resource authorization are separate. Disabling a user does not automatically revoke an app's independently granted access.

**Concept diagram:** Application definition → Tenant service principal → Permission grant → Resource activity

### Model interview answer
I would establish the application and service principal, owner, business purpose, granted permission type and approval, and correlate consent and credential-change audit with workload sign-ins and resource activity. I would coordinate approved app containment and least-privilege changes, verify resource-side results and confirm required business functionality.

### Stakeholder explanation
A separate application identity may retain access even after a person's account is disabled. We need to contain the application independently where evidence warrants it.

### Report language
Unexplained app authorization change and continued app-only requests require separate application incident scope. Validate grant, owner and resource activity; verify approved containment at the resource.

### Follow-ups
- **Is admin consent always suspicious?** No. It is a sensitive administrative action that must match approved business need.
- **Do app registration and service principal mean the same thing?** No. One defines the application and the other represents its identity in a tenant.
- **Does employee MFA protect all service principals?** No. Assess workload-specific policy support, authorization and actual activity.

### Self-assessment
- [ ] Distinguish delegated and application permissions.
- [ ] Separate user and workload containment.
- [ ] Correlate approval, audit and resource activity.
- [ ] Validate app recovery and least privilege.

### References
- [Microsoft consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
- [Microsoft workload Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Microsoft consent troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/troubleshoot-consent-issues)

[Related graph concept](../docs/ad-graph.html#apps)

---

## Hybrid identity: on-premises incident, cloud scope

**Hybrid · Advanced**

**Scenario:** The on-premises identity team reports compromise of a synchronization server. The cloud team confirms normal tenant sign-in, but cannot identify the configured authentication method or independent emergency access.

**Question:** How would you determine the scope of the hybrid identity incident?

### Mechanism
Synchronization transfers selected identity attributes; it is not synonymous with federation or password validation. PHS, PTA and federation have distinct trust dependencies. Cloud roles, app authorization and emergency access must be reviewed independently of ordinary on-premises sign-in. Normal cloud availability does not establish integrity.

**Concept diagram:** Source directory → Synchronization infrastructure → Authentication design → Cloud authorization

### Model interview answer
I would document the actual source authority, synchronization scope, authentication method, identity infrastructure and protected administration. I would correlate on-premises and cloud configuration and audit evidence, identify affected identities and applications, and coordinate authorized containment. I would verify independent tenant recovery access and both directory and cloud acceptance criteria before closing the incident.

### Stakeholder explanation
A compromise of shared identity infrastructure can affect more than one environment. We must identify which trust dependencies are actually in use before deciding what to restore or contain.

### Report language
Hybrid infrastructure integrity concern; cloud impact not yet established. Confirm synchronization and authentication design, cloud administrative activity and independent recovery access; record scope and validation ownership.

### Follow-ups
- **Does password hash synchronization mean federation is enabled?** No. They are different identity architecture choices.
- **Does successful cloud sign-in prove tenant integrity?** No. It demonstrates availability for that sign-in.
- **Should on-prem and cloud teams investigate independently?** They need distinct evidence and owners, but coordinated incident scope and recovery.

### Self-assessment
- [ ] Separate synchronization and authentication.
- [ ] Identify the actual trust boundaries.
- [ ] Consider user and application scope.
- [ ] Require independent cloud recovery and validation.

### References
- [Entra architecture guidance](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices)
- [Emergency access](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Forest recovery](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)

[Related graph concept](../docs/ad-graph.html#sync)

---

## CVE prioritization and closure evidence

**AD CS · Intermediate**

**Scenario:** A scanner reports CVE-2024-49019 on a CA. The server team says its latest cumulative update was applied, while the report was generated before the maintenance window. No post-change evidence has been provided.

**Question:** How do you validate applicability, prioritize and close the finding?

### Mechanism
A CVE identifies a disclosed software vulnerability, not a confirmed state of an individual asset. Scanner collection time, product version, update supersedence and vendor affected-product guidance determine applicability. A configuration issue may remain even when the software flaw has been fixed. Certificate infrastructure criticality influences prioritization.

**Concept diagram:** Vendor advisory → Asset version → Installed update evidence → Retest

### Model interview answer
I would obtain the current CA build and installed update evidence, compare against the Microsoft advisory and supersedence, and confirm the scanner's detection time. I would treat the claimed patch as unverified until supported. I would request a current authorized retest and review ordinary issuance functionality, tracking any remaining configuration findings separately.

### Stakeholder explanation
The old scan may no longer reflect the server's state. We need dated patch evidence and a new validation before closing the risk.

### Report language
CVE finding pending post-maintenance validation. Compare actual build and updates with vendor applicability; document approved retest, service regression and owner acceptance.

### Follow-ups
- **Does a high CVSS score determine the entire priority?** No. Consider vendor severity, known threat context, applicability, asset criticality and compensating controls.
- **Is a scanner result older than patching necessarily a false positive?** No. It may have been accurate when collected; current status needs revalidation.
- **What is sufficient closure evidence?** Applicable update evidence, dated retest and appropriate service validation; risk acceptance is a separate decision.

### Self-assessment
- [ ] Check version and advisory applicability.
- [ ] Distinguish stale detection from false positive.
- [ ] Prioritize CA criticality and evidence confidence.
- [ ] Require independent retest.

### References
- [Microsoft CVE-2024-49019](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-49019)
- [Microsoft certificate posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)

[Related graph concept](../docs/ad-graph.html#cve-review)

## Foundation questions and certification reading

1. What is a domain? A directory and administrative boundary within an AD forest.
2. What is a forest? One or more domains sharing schema, configuration and trust relationships; the forest is the primary AD security boundary.
3. Why DNS? Clients locate domain services using DNS records including SRV records.
4. Kerberos vs LDAP? Kerberos authenticates; LDAP queries and modifies directory data subject to authorization.
5. What is an SPN? An identifier associating a service instance with an account.
6. What is a GPO? A policy object applying settings to users and computers according to scope and processing rules.
7. What is AD CS? Microsoft's certificate authority and PKI role.
8. What is an ACL? Rules describing access to an object.
9. What is Entra ID? A cloud identity and access management service, not a hosted AD DS domain controller.
10. App registration vs service principal? Application definition versus its tenant-local identity.
11. OAuth vs OIDC? OAuth delegates authorization; OIDC adds authentication.
12. What is PIM? Governance for eligible and time-bound privileged access.
13. What is Conditional Access? Policy evaluation using signals to enforce access requirements.
14. What is PHS? Synchronization of derived password hashes for cloud authentication.
15. What is ITDR? Detection and response focused on identity threats.
## Certification sequence
SC-300 for cloud administration, CRTP for AD, CARTP for cloud identity, then CRTE/CARTE if appropriate. PNPT is optional for broader methodology. Consult current provider objectives before purchase.
