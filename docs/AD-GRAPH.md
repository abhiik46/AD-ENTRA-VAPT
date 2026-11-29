# Identity security technical reference

Companion to [Graph Studio](ad-graph.html). 56 concepts, 82 conceptual relationships. Each concept includes a technical article, a fictional worked example, an architecture/control diagram, a knowledge check and topic-specific reading. Relationships are educational, not verified exploitability. Examples have not been executed in a lab.

## Foundation

### Forest & domains

**Forest, domain and OU boundaries**

The forest is the overarching directory trust boundary; domains partition directory data, while organizational units arrange objects for administration and policy. Domains within one forest have built-in transitive trust relationships. An OU may limit routine delegated administration but does not constitute an independent forest boundary. Assess ownership and administrative dependencies before describing an architecture as isolated.

**Concept diagram:** Forest → Domain partition → Organizational unit

**Worked example:** An acquired company is placed in a dedicated OU. The business calls it an isolated directory. Record the actual delegation and forest ownership; distinguish operational separation from a separate identity trust boundary.

**Knowledge check:** Does moving accounts to another OU create an independent forest security boundary?

**Answer:** No. OU delegation and forest-level trust are distinct.

**How it works:** An AD forest shares schema and configuration; domains partition directory data and administrative scope. A domain is not an independent security boundary within its forest.

**Risk:** A compromised identity control plane can affect trust across the forest.

**Evidence:** Approved forest and domain inventory, owners, topology and business boundaries.

**Detection:** Monitor changes to forest configuration and privileged directory administration.

**Hardening and validation:** Protect all identity control-plane assets, separate administration and document recovery scope.

**Learning exercise:** Draw a fictional two-domain forest and verify both domains are represented in an approved inventory.

**Topic references**

- [AD logical model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model)
- [Service administrator authority](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/service-administrator-scope-of-authority)

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/02-directory.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### DNS & time

**DC Locator and service discovery**

AD uses DNS service records to advertise domain-controller capabilities and support discovery. Sites influence which domain controller a client locates. Windows Server 2025 changes legacy NetBIOS-based discovery behavior. Authentication failure can therefore reflect resolver, discovery or site configuration rather than an invalid credential. Establish the service dependency before investigating identity threats.

**Concept diagram:** Client resolver → DNS service records → Domain service discovery

**Worked example:** A lab client can ping a DC but cannot discover its domain. Compare the approved resolver, service records and a healthy reference client; capture the observed error before classifying the issue.

**Knowledge check:** Does successful ICMP reachability establish directory authentication health?

**Answer:** No. DNS service discovery, time, protocol connectivity and authentication need separate verification.

**How it works:** AD service discovery uses DNS records; reliable time supports Kerberos authentication. DNS and time are operational dependencies rather than authorization controls.

**Risk:** Misconfigured dependencies can cause failures and impair visibility; unexpected changes may indicate tampering.

**Evidence:** Resolver configuration, domain service records, approved time source and clock status.

**Detection:** Review DNS configuration changes and time synchronization errors.

**Hardening and validation:** Restrict DNS administration, maintain approved resolvers and monitor time health.

**Learning exercise:** In an isolated lab compare expected DNS service records and time source to client observations.

**Topic references**

- [DC Locator](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator)
- [DC discovery troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/troubleshoot-domain-controller-location-issues)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/investigate-domain) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory) · [AD privileged access tier model](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model)

### Domain controllers

**Domain controller compromise: why the forest matters**

A writable DC is an authority for directory records, account authentication and replication. The security boundary is the forest, not an isolated server. Microsoft cautions that a compromised DC can invalidate trust in the forest. This differs from a compromised ordinary member server, where the directory may still be trustworthy. Assess management systems and backup administrators as part of the identity control plane, not just the DC's operating system.

**Concept diagram:** Identity request → Domain controller → Authorized service

**Worked example:** Fictional evidence: DC-A is patched and centrally monitored; DC-B has no endpoint-integrity evidence and shares a management account with ordinary workstations. Record the second DC's integrity as unknown and the administrative design as a control gap. A patch report cannot establish trustworthy administration.

**Knowledge check:** What does a successful domain logon establish after an unresolved DC integrity alert?

**Answer:** It demonstrates that authentication is available, not that the forest's integrity has been restored.

**How it works:** DCs host directory and authentication services. Their integrity is foundational to domain trust.

**Risk:** Unauthorized DC administration or integrity loss can affect many identities and services.

**Evidence:** DC inventory, build, patch, protected administrative access and backup records.

**Detection:** Correlate DC integrity alerts, privileged logons and directory change audit.

**Hardening and validation:** Treat DCs as identity control-plane assets with dedicated administration and tested recovery.

**Learning exercise:** Review a fictional DC baseline and identify missing integrity and recovery evidence.

**Topic references**

- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)
- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

Related study: [CS-036](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Directory replication

**Directory consistency and replication context**

Connection objects represent inbound replication relationships. Directory partitions and sites determine replication scope and topology. A successful read from one domain controller is not proof that every other controller has the same current state. Legitimate replication health and authorization to interact with directory data are separate assessment questions. Avoid treating ordinary replication activity as a credential-access alert without context.

**Concept diagram:** Approved directory change → Replication topology → Consistent directory state

**Worked example:** Two fictional DCs return different group membership results after a documented change. Compare the collection times and replication health before assigning a cause. Escalate unexplained changes independently of normal convergence.

**Knowledge check:** Does inconsistent data on two DCs prove tampering?

**Answer:** No. Check replication health, timing and approved changes before reaching that conclusion.

**How it works:** Replication distributes directory data and changes between authorized DCs. Topology and schedule affect consistency.

**Risk:** Unexpected replication permissions or integrity failures can undermine directory confidentiality or consistency.

**Evidence:** Approved replication principals, topology, health summary and change records.

**Detection:** Review unexpected replication-related activity and replication errors with appropriate auditing.

**Hardening and validation:** Restrict replication privileges to justified principals and monitor directory health.

**Learning exercise:** Compare two synthetic replication summaries and classify a missing result as unknown.

**Threat context — DCSync and directory replication integrity (T1003.006):** DCSync is a credential-access threat associated with misuse of directory replication. Legitimate replication is essential for consistent directory services. The assessment must distinguish approved directory infrastructure and replication authority from unauthorized use; the impact can reach beyond a single account.

**Investigation:** Review approved replication actors, directory audit and identity-sensor alerts. Ordinary DC replication and certain authorized identity services can be legitimate. An alert needs contextual validation.

**Protection:** Maintain narrowly governed replication authorization, protect domain controllers, and involve forest-recovery specialists when directory confidentiality is in doubt.

- [MITRE credential access](https://attack.mitre.org/tactics/TA0006/)
- [Defender identity alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr)

**Topic references**

- [AD replication concepts](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/replication/active-directory-replication-concepts)
- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory) · [AD privileged access tier model](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model)

### Asset & scope inventory

**Assessment inventory and collection coverage**

Graph analysis is constrained by scope, collection methods and time. Track forest and domain identity, DC inventory, CA and sync infrastructure, identity providers and asset owners. Reconcile independent inventory records rather than assuming every asset is represented in an exposure graph. Maintain an explicit unknown category for assets whose evidence has not been collected. A public learning diagram is not an inventory of a real tenant.

**Concept diagram:** Approved inventory → Collection scope → Coverage report

**Worked example:** A fictional CMDB lists four DCs, while the approved audit export contains three. Document coverage as three of four, identify the missing asset owner and request dated evidence. Do not report 100% coverage from the subset.

**Knowledge check:** What is the denominator for audit coverage?

**Answer:** All applicable in-scope assets, not only the assets already returning telemetry.

**How it works:** An identity assessment begins with a dated forest, domain, tenant and asset inventory. A graph represents only its collection scope.

**Risk:** Incomplete inventory hides gaps; missing evidence must not be interpreted as a passing control.

**Evidence:** Approved asset list, owners, collection time, exclusions and collection coverage.

**Detection:** Reconcile evidence sources with inventory; report unmonitored assets separately.

**Hardening and validation:** Assign owners and review scope at each assessment.

**Learning exercise:** Given five fictional DCs and reports for four, record four covered and one unknown.

**Topic references**

- [Enterprise exposure map](https://learn.microsoft.com/en-us/security-exposure-management/enterprise-exposure-map)
- [Defender for Identity assessments](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment)

[Primary reference](https://learn.microsoft.com/en-ca/defender-for-identity/security-assessment) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory) · [AD privileged access tier model](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model)

### Graph evidence quality

**Relationship meaning, confidence and freshness**

An architectural edge describes how components relate; an observed edge is supported by a dated record; an inferred edge requires further validation. These concepts must not be conflated with verified exploitability. Effective rights, resource scope, software versions, business approvals and compensating controls can change interpretation. A useful exposure review maintains the source, date and meaning of each relationship, along with an evidence confidence field.

**Concept diagram:** Relationship claim → Independent evidence → Validated finding

**Worked example:** A fictional graph connects a group to a business application. The entitlement record is 90 days old and the application owner reports that the assignment changed last week. Mark the relationship stale pending a current approved export rather than treating it as a confirmed finding.

**Knowledge check:** Does a connecting line prove that unauthorized access is possible?

**Answer:** No. It describes a claimed relationship and requires current, applicable evidence to establish its security meaning.

**How it works:** A graph edge is a relationship claim, not necessarily a verified access path. Separate dependencies, observations and inferred relationships.

**Risk:** Stale or differently scoped data can produce false conclusions.

**Evidence:** Relationship definition, date, source, scope and independent evidence.

**Detection:** Check whether source data is complete and corroborated.

**Hardening and validation:** Store confidence and time with each observation; retest after changes.

**Learning exercise:** Classify a fictional relationship as documented, inferred or unknown and justify it.

**Topic references**

- [Enterprise exposure map](https://learn.microsoft.com/en-us/security-exposure-management/enterprise-exposure-map)
- [Exposure management overview](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

[Primary reference](https://learn.microsoft.com/en-ca/defender-for-identity/security-assessment) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory) · [AD privileged access tier model](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model)

### Forest & external trust governance

**Trust and resource authorization**

Domain trusts facilitate authentication across directory boundaries. The configured relationship does not by itself grant every authenticated identity permission to every resource. Within a forest, built-in domain relationships are part of the shared directory architecture. For separately governed relationships, document the owner, business purpose, applicable policy and intended access scope.

**Concept diagram:** Identity domain → Documented trust → Resource authorization

**Worked example:** A partner has an approved trust for collaboration. An assessment report describes all partner users as having access to an internal application without inspecting its permissions. Mark that conclusion unverified and request the actual resource access evidence.

**Knowledge check:** Does an existing trust prove access to a specified application?

**Answer:** No. Resource authorization and applicable trust policy determine effective access.

**How it works:** Trust relationships support authentication across administrative boundaries. Trust configuration and actual resource authorization are separate.

**Risk:** Unnecessary or poorly governed trusts expand dependencies and complicate incident response.

**Evidence:** Trust inventory, owner, approved purpose, boundaries, review date and applicable policy.

**Detection:** Review trust configuration changes against change control and authentication context.

**Hardening and validation:** Review trust necessity, monitor configuration and document recovery boundaries.

**Learning exercise:** Draw two fictional forests and explain which evidence is needed to establish authorized access.

**Topic references**

- [AD logical model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model)
- [Service administrator authority](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/service-administrator-scope-of-authority)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/02-directory.md)

Further reading: [AD security architecture](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

## Authentication

### Kerberos

**Understanding ticket audit evidence**

The initial authentication exchange and the service-ticket exchange are separate operations. Audit events 4768 and 4769 record requests for those ticket types when the applicable audit settings are enabled. Starting with the January 14, 2025 cumulative security update, Windows Server 2016 and later can emit a revised 4768 schema. Normalize event versions before comparing fields across domain controllers. In a fictional dataset, distinguish a normal ticket request from an unexplained anomaly; do not treat a ticket event by itself as proof of credential theft.

**Concept diagram:** Initial authentication → Ticket request → Service authorization

**Worked example:** A fictional user logs on normally, producing a TGT request and later a service-ticket request. The SIEM has a parser for the old event schema only. Compare raw event versions and normalization before labeling missing fields as an anomaly.

**Knowledge check:** A SIEM parser expects an older 4768 schema. Why could an updated DC appear to have missing values?

**Answer:** The event schema and parser may differ; verify build, event version, raw record and normalization before interpreting absence.

**How it works:** Kerberos uses a KDC to issue tickets for authentication. The resource still evaluates authorization separately.

**Risk:** Weak account protection, legacy configuration or compromised authentication infrastructure can undermine ticket assurance.

**Evidence:** Supported encryption policy, time health, account governance and normal ticket-request logs.

**Detection:** Review event 4768 and 4769 in context; event versions and auditing vary.

**Hardening and validation:** Maintain supported encryption, protect privileged and service identities, and investigate anomalies.

**Learning exercise:** Explain a normal test sign-in using fictional ticket-request records without extracting ticket material.

**Threat context — Kerberoasting and forged tickets (T1558):** Kerberoasting concerns exposure of service-account credential material through Kerberos service tickets; forged-ticket threats concern integrity of ticket-based trust. These are distinct risks, not interchangeable findings. Service account governance, ticket audit and incident scope must be assessed together.

**Investigation:** A normal service ticket is not evidence of a credential-access incident. Compare authentication activity with approved workloads and service-account lifecycle; investigate suspicious activity alongside endpoint and directory evidence.

**Protection:** Review service-account ownership, managed credential adoption, privileged access and the relevant ticket and endpoint telemetry.

- [MITRE T1558](https://attack.mitre.org/techniques/T1558/)
- [Kerberoasting T1558.003](https://attack.mitre.org/techniques/T1558/003/)
- [Defender identity alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr)

**Topic references**

- [Event 4768 and schema changes](https://learn.microsoft.com/windows/security/threat-protection/auditing/event-4768)
- [Advanced audit policy](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration)

[Primary reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### NTLM & legacy auth

**NTLM dependency and authentication assurance**

NTLM is a challenge-response authentication family, not an authorization protocol. Windows can fall back to it when Kerberos is unavailable or an application explicitly requires it. Audit credential validation and the NTLM operational channel separately: the former records authentication validation, while the latter provides policy and dependency context. Microsoft has introduced enhanced auditing on supported Windows versions; verify actual build and event format. A successful NTLM logon does not by itself demonstrate relay or misuse.

**Concept diagram:** Client identity → Authentication service → Resource authorization

**Worked example:** A synthetic file service has 120 successful legacy authentications per week, all mapped to an approved application. Another service has unknown ownership. Classify the first as a documented dependency requiring migration planning, the second as a review gap. Stage policy changes only after owner-led compatibility tests.

**Knowledge check:** Why should a team audit before restricting NTLM?

**Answer:** An existing application may require it; audit records identify dependencies and inform a controlled migration.

**How it works:** NTLM is a challenge-response family. Its continued use often reflects application or device dependencies.

**Risk:** Legacy authentication can weaken assurance and complicate enforcement of modern controls.

**Evidence:** Approved NTLM dependency inventory, applicable policy and authentication audit.

**Detection:** Review NTLM-related audit and unexpected legacy authentication usage.

**Hardening and validation:** Reduce unnecessary use through staged compatibility testing and supported alternatives.

**Learning exercise:** Classify three fictional applications by known or unknown NTLM dependency.

**Threat context — Password spraying and legacy authentication (Credential abuse):** Password spraying is a broad account-targeting pattern rather than an ordinary single-user failed login. NTLM usage is not itself malicious, but legacy authentication dependencies can limit the assurance of modern controls. Identify the protocol, application, account population and applicable policy independently.

**Investigation:** Correlate authentication failures and successes with known applications, source context and approved activity. Do not assume that failed logons alone establish account compromise.

**Protection:** Inventory legitimate legacy authentication, use strong supported authentication and review account policy and telemetry with application owners.

- [Defender identity alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr)
- [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture)

**Topic references**

- [NTLM audit enhancements](https://support.microsoft.com/en-us/servicing/os/windows/2025/07/overview-of-ntlm-auditing-enhancements-in-windows-11-version-24h2-and-windows-server-2025)
- [Credential validation auditing](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-credential-validation)

Related study: [CS-041](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### LDAP signing

**Signing versus channel binding**

LDAP signing protects integrity, TLS protects the transport, and channel binding connects a supported TLS-protected authentication exchange to its channel. These are related but not interchangeable protections. Microsoft documents stronger LDAP signing defaults for new Windows Server 2025 deployments; an upgrade can preserve earlier policy. Inventory the actual effective settings and business dependencies rather than judging the environment by the OS version alone.

**Concept diagram:** Client connection → Channel protection → Directory service

**Worked example:** A fictional new Server 2025 DC and an upgraded DC report different effective signing policies. Verify deployment history and the actual resultant settings. Record the gap relative to the approved baseline and test authorized application connectivity before changing settings.

**Knowledge check:** Two fictional DCs run Server 2025. One is upgraded, the other newly installed. Can you assume their effective signing policies match?

**Answer:** No. Check effective policy and deployment history, then validate normal application compatibility.

**How it works:** LDAP accesses directory data. Signing protects message integrity; TLS protects transport confidentiality; channel binding is a distinct assurance mechanism.

**Risk:** Weak or incompatible configurations can expose directory communications or interrupt legitimate services.

**Evidence:** OS build, resultant LDAP signing and channel-binding policy, and dependency inventory.

**Detection:** Review LDAP audit and compatibility failures; verify logging configuration first.

**Hardening and validation:** Apply supported settings after testing dependencies and record exceptions.

**Learning exercise:** Compare an approved policy baseline against fictional resultant policy evidence.

**Topic references**

- [LDAP signing overview](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing)
- [LDAP channel binding](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-channel-binding)
- [Group Policy and upgrade behavior](https://learn.microsoft.com/en-us/windows-server/identity/manage-ldap-signing-group-policy)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### SMB integrity

**SMB integrity, confidentiality and compatibility**

SMB signing protects message integrity, whereas encryption protects confidentiality. Windows release, edition, direction and effective policy affect signing requirements. Microsoft documentation distinguishes specific inbound and outbound defaults; do not apply one historical statement to every Windows build. File and share authorization must still be checked even when transport protections are enabled.

**Concept diagram:** SMB client → Integrity protection → File service

**Worked example:** A legacy storage device stops responding after an approved security baseline change. Identify the supported protocol and signing behavior, owner and compatibility issue. Request a governed remediation rather than indiscriminately relaxing the baseline.

**Knowledge check:** Does SMB signing establish encrypted transport and correct resource permissions?

**Answer:** No. Signing, encryption and resource authorization must each be assessed.

**How it works:** SMB supports file and resource sharing. Signing provides integrity and encryption provides confidentiality.

**Risk:** Inadequate protection or excessive resource permissions may expose data or undermine trust.

**Evidence:** Client and server signing configuration, approved shares, access matrix and build.

**Detection:** Review unexpected share access and configuration changes using available audit.

**Hardening and validation:** Apply supported signing and encryption requirements, and restrict share and file permissions.

**Learning exercise:** Compare synthetic client and server signing records; explain why signing is not authorization.

**Topic references**

- [SMB signing behavior](https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-signing)
- [SMB signing overview](https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-signing-overview)

[Primary reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### Kerberos preauthentication

**Kerberos initial authentication evidence**

Preauthentication contributes to the initial exchange between a client and the Kerberos authentication service. Event 4768 describes a TGT request, while event 4771 records a preauthentication failure when applicable audit settings generate the event. Not every 4768 field has the same meaning across versions or clients. Compare account configuration with approved exceptions and the actual raw event. A preauthentication anomaly is a reason to investigate, not proof that credentials were acquired.

**Concept diagram:** Client authentication → KDC policy → Ticket request audit

**Worked example:** A fictional monitoring report includes a client with an unusual preauthentication value and an approved legacy application. Confirm event version, account owner, policy and application dependency. Record the anomaly and its unresolved context rather than claiming successful credential theft.

**Knowledge check:** Can every failed initial authentication be identified from event 4768 alone?

**Answer:** No. Applicable failure events, including 4771, and audit coverage must be considered.

**How it works:** Preauthentication contributes to initial Kerberos identity assurance. Account exceptions and encryption policy require separate review.

**Risk:** Obsolete exceptions and weak account governance can undermine assurance.

**Evidence:** Approved exception list, supported DC build, policy and normal test authentication records.

**Detection:** Review TGT request events with current event schema and audit configuration; a single event is not proof.

**Hardening and validation:** Review exceptions and maintain supported account and encryption policy.

**Learning exercise:** Compare fictional normal TGT events with approved account policy.

**Threat context — AS-REP roasting (T1558.004):** Kerberos preauthentication contributes to identity assurance before initial ticket issuance. AS-REP roasting refers to potential credential exposure associated with accounts that lack this protection. It differs from service-ticket-related exposure. A historical account exception alone does not demonstrate actual credential compromise.

**Investigation:** Review the account's approved exception, authentication policy and applicable audit coverage. Correlate unusual authentication activity with account ownership and the business context.

**Protection:** Resolve unjustified exceptions through approved changes and verify ordinary authentication and application compatibility.

- [MITRE T1558.004](https://attack.mitre.org/techniques/T1558/004/)
- [Defender identity alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr)

**Topic references**

- [Event 4768](https://learn.microsoft.com/windows/security/threat-protection/auditing/event-4768)
- [Kerberos authentication service auditing](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/audit-kerberos-authentication-service)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

### Remote administration boundaries

**Remote administration and logon context**

RDP, SMB, WMI and WinRM expose different management interfaces and authorization models. A remote logon record identifies a logon type, not the exact action taken afterward. Network logon type 3 and remote-interactive type 10 have legitimate uses. Review the originating managed device, identity, target role, change approval and endpoint telemetry to distinguish expected administration from suspicious access.

**Concept diagram:** Admin identity → Management boundary → Target service

**Worked example:** A fictional server has two network logons by an administrative identity. One corresponds to an approved backup service and the other has no matching maintenance record. Investigate the unexplained record without claiming a specific credential-reuse technique.

**Knowledge check:** Does logon type 3 prove pass-the-hash?

**Answer:** No. It describes network logon context; method and intent require additional evidence.

**How it works:** RDP, WinRM, WMI and SMB serve distinct legitimate management purposes; authentication does not automatically authorize remote administration.

**Risk:** Excessive remote administration expands the impact of an identity compromise.

**Evidence:** Management service inventory, firewall policy, approved admins and endpoint baseline.

**Detection:** Correlate remote logons with device identity and approved maintenance windows.

**Hardening and validation:** Use dedicated management networks and protected administrator identities.

**Learning exercise:** Compare two fictional maintenance sessions and identify which lacks authorization.

**Threat context — Pass-the-hash and pass-the-ticket (T1550):** These are forms of unauthorized use of alternative authentication material. They differ from ordinary remote administration, which is a legitimate capability governed by resource authorization. A remote logon alone does not reveal which form of credential misuse, if any, occurred.

**Investigation:** Correlate logon context, endpoint activity, administrative approval and the resource accessed. Treat unfamiliar remote activity as an investigation lead, not proof of a particular technique.

**Protection:** Protect administrative identities, enforce management boundaries and verify endpoint protection and approved remote access.

- [MITRE T1550](https://attack.mitre.org/techniques/T1550/)
- [Defender identity alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr)

**Topic references**

- [Windows audit categories](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration)
- [Protected AD administration](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model)

Related study: [CS-048](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AUTHENTICATION-REFERENCE.md)

Further reading: [Windows authentication architecture](https://learn.microsoft.com/en-us/windows-server/security/windows-authentication/windows-authentication-architecture) · [Kerberos protocol overview](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)

## Governance

### User lifecycle

**Identity lifecycle and account state**

Creation, enabling, group assignment, authentication-method enrollment and retirement are distinct lifecycle events. An account may still exist after a worker leaves for retention reasons; the important questions concern access state, ownership and approved dependencies. Cloud sessions and app identities can require additional response actions. Microsoft recommends correlating identity attributes, sign-in and audit records for accounts created outside normal processes.

**Concept diagram:** Joiner / mover / leaver → Account state → Access review

**Worked example:** A fictional contractor departed yesterday. The directory account is disabled, but the access-review ticket is open and a cloud resource still shows an active session. Record the known disablement separately from unresolved downstream access. Ask the resource owner for evidence of approved containment.

**Knowledge check:** Does a disabled on-premises account establish that every cloud session has ended?

**Answer:** No. Synchronization, token lifetime, resource enforcement and independently granted application access must be considered.

**How it works:** User accounts represent people or designated functions. Ownership, lifecycle and authentication policy are separate controls.

**Risk:** Obsolete, shared or poorly governed accounts increase unauthorized access risk.

**Evidence:** Current owner, account status, business purpose, access review and authentication policy.

**Detection:** Review account creation, enablement, disablement and unexpected authentication events.

**Hardening and validation:** Implement joiner-mover-leaver controls and separate privileged identities.

**Learning exercise:** Classify fictional accounts as active, obsolete or insufficient evidence.

**Topic references**

- [User account security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-user-accounts)
- [Emergency user access revocation](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)

Related study: [CS-017](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/10-governance.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Groups & membership

**Privileged group lifecycle and security events**

A security group can carry permissions through nested membership and resource assignments. Membership in a group does not automatically mean the same access on every resource. Event 4728 applies to additions to security-enabled global groups; 4732 and 4756 cover local and universal group scopes respectively. Review the identity of the actor, the target group, approval and effective access instead of treating all additions as compromise.

**Concept diagram:** Access request → Group assignment → Resource authorization

**Worked example:** Fictional evidence: a global-group addition at 09:12 matches an approved request, but a privileged universal-group addition has no ticket. Investigate the second change independently. Confirm the actual entitlement was removed through approved change and ordinary resource access still works.

**Knowledge check:** Does event 4728 prove someone joined Domain Admins?

**Answer:** No. It describes a global security-group addition. Inspect the actual target group, actor and context.

**How it works:** Groups collect entitlements. Nested membership means direct and effective membership can differ.

**Risk:** Unjustified privileged membership can undermine least privilege and accountability.

**Evidence:** Approved access requests, direct and effective membership and group owners.

**Detection:** Review group-change events 4728, 4732 and 4756 as applicable to scope.

**Hardening and validation:** Recertify privileged access, remove obsolete grants via approved changes and verify normal service.

**Learning exercise:** Compare fictional approval records with membership evidence and explain one discrepancy.

**Topic references**

- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [AD account reference](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts)

Related study: [CS-030](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://attack.mitre.org/techniques/T1098/) · [Academy guide](../textbook/04-ad-assessment.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Directory ACLs

**Effective rights are not the same as an ACL entry**

AD stores object security descriptors containing ownership and access-control information. An access control entry is only one input to an authorization decision: object class, inheritance, group membership and the requested right affect interpretation. Excessive delegated rights are therefore a security finding only when evaluated in scope and compared with approved business requirements. Privileged objects may follow different descriptor management rules from ordinary objects.

**Concept diagram:** Principal → Security descriptor → Directory object

**Worked example:** Fictional evidence: Helpdesk has an approved delegated right in an employee OU, while a separate privileged object has an unexplained security descriptor change. Review the two scopes independently. A 5136 event can establish an object modification with appropriate auditing, not the actual impact or malicious intent.

**Knowledge check:** Why should a scanner-reported ACL finding be validated against the object and business requirement?

**Answer:** The scanner may not resolve effective permissions or intended scope. Validate the descriptor, authorized access and actual requirement before assigning severity.

**How it works:** A security descriptor governs access to an object. Ownership, inheritance, allow and deny entries and context affect effective rights.

**Risk:** Excessive delegated administration can weaken directory-object integrity.

**Evidence:** Approved delegation, object owner, ACL and effective-permission assessment.

**Detection:** Review changes to sensitive objects and their security descriptors; audit coverage varies.

**Hardening and validation:** Limit delegated rights to business need, review inheritance and test authorized operations.

**Learning exercise:** Explain why a single permission entry does not establish effective access.

**Topic references**

- [Directory change audit](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/audit-directory-service-changes)
- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

Related study: [CS-030](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/04-ad-assessment.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Group Policy

**Group Policy scope and resultant settings**

A Group Policy Object includes directory-stored information and a file-system template. Linking, filtering, processing order, inheritance and endpoint state determine effective settings. A policy visible in a management console is not proof that all intended endpoints receive it. Review ownership of policy objects separately from policy application.

**Concept diagram:** Policy configuration → Scope and processing → Resultant policy

**Worked example:** A fictional hardening policy is documented as configured, but the approved test workstation does not show its required setting. Compare OU placement, filtering and resultant policy evidence. Record the configuration and enforcement observations separately.

**Knowledge check:** Can a correctly configured policy fail to apply?

**Answer:** Yes. Scope, filtering, processing and replication may affect the effective result.

**How it works:** GPOs centralize settings. Links, filtering and processing determine which settings apply.

**Risk:** Unauthorized policy changes can affect many systems; a configured policy may not actually apply.

**Evidence:** GPO ownership, links, approved changes, filtering and resultant policy.

**Detection:** Review directory and policy-change records together with endpoint telemetry.

**Hardening and validation:** Restrict policy administration, maintain approved baselines and validate resultant policy.

**Learning exercise:** Use the academy's harmless test GPO lab to compare intended and actual settings.

**Threat context — Unauthorized Group Policy modification (T1484.001):** Group Policy distributes approved configuration to domain systems. Unauthorized modification may affect the integrity of many endpoints. The GPO object in AD and corresponding policy content need consistent review; resultant policy depends on links, inheritance, filtering and client processing.

**Investigation:** Compare directory and policy-file change records against approved tickets, GPO ownership and scope. Examine resultant policy on authorized test devices. Distinguish a normal scheduled policy change from unexplained modifications.

**Protection:** Restrict policy administration to accountable roles, monitor changes and retest the intended client configuration after approved remediation.

- [MITRE ATT&CK T1484.001](https://attack.mitre.org/techniques/T1484/001/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0305/)
- [Directory changes audit](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)

**Topic references**

- [Group Policy scope](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-scope)
- [Group Policy processing](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing)

Related study: [CS-029](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://attack.mitre.org/mitigations/M1015/) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Service accounts

**Service identity exposure and credential lifecycle**

Traditional service accounts, standalone managed accounts, group managed service accounts and delegated managed service accounts have different lifecycle and platform requirements. A gMSA is managed by the domain and permits approved services on authorized hosts to use a managed credential. Managed rotation is not proof of least privilege: ownership, host authorization and resource access still matter. dMSA support depends on the Windows Server version.

**Concept diagram:** Application owner → Managed identity → Business resource

**Worked example:** Fictional evidence: a legacy application has an owner but no current rotation evidence; a managed service account has broad business-resource access without justification. Review lifecycle and permission scope as separate observations. Use metadata instead of collecting actual passwords.

**Knowledge check:** Does converting an application to a managed service account automatically remove excess permissions?

**Answer:** No. Credential lifecycle and authorization are separate. Review the account's intended resource access.

**How it works:** Service identities support applications and scheduled workloads. Their lifecycle differs from human user accounts.

**Risk:** Unowned or overprivileged service identities create long-lived exposure and recovery dependencies.

**Evidence:** Service owner, approved scope, credential rotation metadata and usage records.

**Detection:** Monitor unusual usage and unauthorized account or privilege changes.

**Hardening and validation:** Prefer supported managed service identity mechanisms and least privilege; validate service continuity.

**Learning exercise:** Assign owners and review dates to a fictional service-account inventory.

**Topic references**

- [Service account architecture](https://learn.microsoft.com/windows/security/identity-protection/access-control/service-accounts)
- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure) · [Academy guide](../textbook/10-governance.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Windows LAPS

**Legacy versus native Windows LAPS**

Windows LAPS supports managed local-account password backup. AD storage protection includes directory permissions and optional encryption in supported configurations. Legacy emulation mode follows older policy and does not provide native password encryption or password history. Therefore identify the actual deployment mode, directory destination, authorized readers and rotation evidence. A rotation record is sufficient for this exercise; never collect password values.

**Concept diagram:** Effective policy → Rotation metadata → Reader governance

**Worked example:** A fictional device has a recent password rotation record but its authorized-reader review is overdue. Record rotation as verified and reader governance as unknown. Do not retrieve the managed password to demonstrate coverage.

**Knowledge check:** A team reports that every endpoint runs modern Windows. Does this prove native encrypted Windows LAPS is deployed?

**Answer:** No. Verify policy, mode, storage destination, supported settings and evidence of rotation.

**How it works:** Windows LAPS manages local administrator password rotation and backup according to configured policy.

**Risk:** Inconsistent rotation coverage or overly broad access to stored credentials can undermine endpoint security.

**Evidence:** Policy coverage, authorized readers, rotation metadata and inventory; no secret values needed.

**Detection:** Review policy and authorization changes plus applicable LAPS operational events.

**Hardening and validation:** Use current supported policy, restrict readers and verify rotation evidence.

**Learning exercise:** Classify fictional devices using rotation metadata only.

**Topic references**

- [Windows LAPS overview](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview)
- [Windows LAPS architecture](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-concepts-overview)

[Primary reference](https://attack.mitre.org/mitigations/M1043/) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Delegation governance

**Kerberos delegation: business purpose and boundaries**

Delegation supports applications that need to access a downstream service on behalf of a user. Unconstrained, constrained and resource-based constrained delegation describe different authorization arrangements. The intended service workflow, approved service identities and actual configuration must be reviewed together. Delegation is not inherently a vulnerability, and a broad permission observation alone does not establish an unauthorized session.

**Concept diagram:** Front-end service → Delegated context → Approved back-end service

**Worked example:** A fictional web application accesses an approved reporting service. Its owner documents the dependency but a second historical delegation relationship lacks current justification. Record the two separately and plan owner-led validation before changing service configuration.

**Knowledge check:** Why can a delegation setting be necessary for an enterprise application?

**Answer:** Some multi-tier services need to act in a delegated user context. Governance must preserve justified functionality while removing obsolete scope.

**How it works:** Kerberos delegation supports service workflows acting in a scoped delegated context. Different delegation models have different requirements.

**Risk:** Obsolete or excessive delegation undermines intended privilege separation.

**Evidence:** Service owner, delegation purpose and scope, approval record and dependencies.

**Detection:** Review unexpected delegation changes with directory audit and service context.

**Hardening and validation:** Remove obsolete delegation through approved change and validate service function.

**Learning exercise:** Compare three fictional service delegation approvals against current business needs.

**Topic references**

- [Kerberos constrained delegation](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-constrained-delegation-overview)
- [Directory change auditing](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/04-ad-assessment.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Protected account governance

**Protected accounts versus Protected Users**

AdminSDHolder provides a reference security descriptor for certain protected administrative objects. This behavior is distinct from the Protected Users security group and its authentication protections. Ordinary OU delegation assumptions can be inappropriate for protected accounts. Verify the protected-object classification and approved effective permissions rather than relying on an account's name.

**Concept diagram:** Protected object → Managed security descriptor → Administrative authorization

**Worked example:** An approved helpdesk permission works for an employee but not for a privileged account. Review the actual protected-object designation and business requirement. Do not weaken administrative safeguards to make an ordinary workflow succeed.

**Knowledge check:** Are AdminSDHolder and Protected Users the same protection?

**Answer:** No. One relates to protected-object permissions; the other provides specific authentication safeguards.

**How it works:** Protected administrative groups and accounts have special security descriptor management, including AdminSDHolder and SDProp.

**Risk:** Unauthorized protected-account policy changes may undermine directory integrity.

**Evidence:** Protected account inventory, approved administrative policy and change history.

**Detection:** Correlate unexpected directory security-descriptor changes with appropriate audit coverage.

**Hardening and validation:** Restrict protected-account administration; verify expected access without altering production policy.

**Learning exercise:** Explain why an ordinary OU delegation is not sufficient evidence for a protected account.

**Topic references**

- [Protected accounts and groups](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/appendix-c--protected-accounts-and-groups-in-active-directory)
- [Protected Users security group](https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/protected-users-security-group)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../textbook/04-ad-assessment.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Computer account lifecycle

**Computer accounts and domain-join lifecycle**

A domain-joined computer has a directory identity distinct from the person using the device. Ownership, provisioning authorization, approved OU placement and retirement are important controls. Microsoft's domain-join hardening changes add restrictions around reuse of existing computer accounts, so historical behavior cannot be assumed. Event 4741 indicates creation; event 4742 describes modification when applicable auditing is enabled.

**Concept diagram:** Approved provisioning → Computer identity → Managed device lifecycle

**Worked example:** A fictional replacement laptop cannot reuse an existing computer object. The owner checks domain-join authorization and current hardening policy instead of weakening protections. Separately, an unexpected computer creation is reconciled with the provisioning ticket.

**Knowledge check:** Does every computer-account creation indicate malicious activity?

**Answer:** No. Compare the actor, account owner, expected provisioning records and target object.

**How it works:** Computer accounts represent domain-joined systems. Device ownership, join policy and lifecycle are separate governance controls.

**Risk:** Unowned or unmanaged computer accounts reduce accountability.

**Evidence:** Approved provisioning process, computer inventory, owners and retirement status.

**Detection:** Compare computer account creation and changes with approved provisioning.

**Hardening and validation:** Restrict provisioning to business requirements and retire obsolete objects.

**Learning exercise:** Classify fictional computers as managed, retired or unknown.

**Topic references**

- [Domain join permissions](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/active-directory-domain-join-permissions)
- [Existing account reuse troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/failure-when-you-use-an-existing-computer-account-to-join-a-domain)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/AD-OPERATIONS.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Managed service accounts

**Group managed service accounts: ownership and lifecycle**

A gMSA provides a domain-managed service credential for supported workloads. Authorized computers use the identity according to the deployment's policy. The account type addresses password lifecycle, but the permissions granted to that service still need independent review. Document the application owner, authorized host population, support requirements and service recovery. Avoid extracting credential material for posture validation.

**Concept diagram:** Service owner → Managed service identity → Authorized workload

**Worked example:** A fictional gMSA supports two approved servers; a third retired server remains in the recorded authorized-host inventory. Record the stale host entry and ask the service owner to verify scope and compatibility before cleanup. Retest the ordinary application service.

**Knowledge check:** Does automatic rotation eliminate service-account risk?

**Answer:** No. Least privilege, ownership, authorized-host scope and monitoring remain important.

**How it works:** Group managed service accounts support managed credentials and service identity lifecycle. Authorized host access is a distinct control.

**Risk:** Overbroad access and missing ownership can weaken service identity protection.

**Evidence:** Approved service identity inventory, host authorization and rotation metadata; no password values needed.

**Detection:** Review changes to service identity configuration and authorized host assignments.

**Hardening and validation:** Use supported managed accounts where appropriate and verify authorized scope.

**Learning exercise:** Review a fictional service inventory and identify missing host authorization evidence.

**Topic references**

- [Manage gMSAs](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts)
- [Directory change auditing](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts) · [Academy guide](../textbook/10-governance.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Service identity assurance

**Kerberos service identity and encryption compatibility**

A service principal name identifies a Kerberos service instance. The associated account has an independent credential and permission lifecycle. Windows ticket audit records on supported updated systems include fields that help evaluate encryption usage; distinguish what is supported by an account from what was used for a specific ticket. Do not equate a legacy encryption observation with proof of credential compromise.

**Concept diagram:** Service identity → Authentication compatibility → Owner review

**Worked example:** A fictional service inventory includes a legacy application with an approved compatibility exception. Compare the ticket audit and owner record, plan supported modernization and verify normal application authentication. Record the exception and review date.

**Knowledge check:** Does a service account's support for an encryption type prove every ticket uses it?

**Answer:** No. Inspect the actual ticket event and relevant account and client configuration.

**How it works:** Service principal names identify Kerberos service instances. Service identity management, credential lifecycle and authorized service scope are separate from ticket issuance.

**Risk:** Unowned service identities or outdated credential policies can weaken the assurance of business services.

**Evidence:** Approved service inventory, owner, supported account type and rotation evidence; avoid retrieving secrets.

**Detection:** Correlate service authentication events with approved service activity and relevant configuration changes.

**Hardening and validation:** Use supported managed identities for suitable services and review obsolete service accounts.

**Learning exercise:** Review a fictional inventory containing an unowned service account and a managed service account.

**Topic references**

- [Kerberos RC4 review](https://learn.microsoft.com/en-us/windows-server/security/kerberos/detect-remediate-rc4-kerberos)
- [Manage gMSAs](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts) · [Academy guide](../textbook/10-governance.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

### Legacy Group Policy data

**Group Policy Preferences historical exposure**

Microsoft bulletin MS14-025 addresses insecure password distribution in certain historical Group Policy Preferences. Installing the update removed the affected configuration capability, but Microsoft explicitly noted that it did not remove policies created before the update. Review legacy policy lifecycle with its owner and distinguish patch state from removal of old sensitive artifacts. Never include secret values in evidence.

**Concept diagram:** Historical configuration → Approved cleanup → Independent retest

**Worked example:** A fictional environment is fully patched but its policy inventory contains an obsolete preference record. Document the historical configuration issue independently of the patch result, assign an approved cleanup owner and determine whether incident procedures require credential remediation.

**Knowledge check:** Does installing MS14-025 automatically remove old affected policy artifacts?

**Answer:** No. Review and remediate existing historical configurations through approved procedures.

**How it works:** Historical policy artifacts may contain data that should not be present in shared policy storage. Legacy configurations require lifecycle review even after security updates.

**Risk:** Sensitive data left in shared configuration can remain accessible after the original feature is retired.

**Evidence:** Approved policy inventory, historical artifact review performed by owner and cleanup records; do not collect secret values.

**Detection:** Review unauthorized policy changes and findings from approved configuration inspection.

**Hardening and validation:** Remove obsolete artifacts through controlled remediation and rotate affected credentials when warranted by incident procedure.

**Learning exercise:** Given a fictional deprecated policy artifact, identify its owner, cleanup evidence and retest requirement.

**Topic references**

- [MS14-025 / CVE-2014-1812](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2014/ms14-025)
- [Group Policy posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/group-policy)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

Further reading: [AD account governance](https://learn.microsoft.com/windows/security/identity-protection/access-control/active-directory-accounts) · [AD security best practices](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory)

## PKI

### Certification authority

**Certification authority architecture**

A root CA anchors a certificate hierarchy; subordinate CAs issue certificates according to their policy and trusted chain. A CA role is distinct from the enrollment channel, template policy and relying service. In enterprise deployments, AD can distribute certificate-related information. A valid certificate chain does not establish the business authorization or identity mapping of the subject. Document CA type, purpose, key custody, issued certificate population and dependent services before evaluating a finding.

**Concept diagram:** Root trust → Issuing authority → Relying party

**Worked example:** A fictional enterprise has an offline root and an issuing CA. The issuing CA owner supplies current configuration, but the root recovery procedure has not been tested. Record the recovery gap independently of routine issuance health. Inspect public certificate chains only in the exercise.

**Knowledge check:** Why is an offline root not sufficient evidence of secure PKI?

**Answer:** Issuing CA policy, key custody, enrollment, revocation, mapping and recovery remain independent controls.

**How it works:** A CA issues signed certificates under its policy. CA host integrity, key custody and trust lifecycle matter independently.

**Risk:** Loss of CA integrity can undermine relying-party trust and may require coordinated recovery.

**Evidence:** CA inventory, approved administrators, certificate chain, key custody and audit settings.

**Detection:** Correlate CA administrative changes and issuance events with approved requests.

**Hardening and validation:** Protect CA infrastructure as a critical identity service and rehearse supported recovery.

**Learning exercise:** Inspect a fictional CA inventory and identify missing ownership or audit evidence.

**Topic references**

- [CA role and hierarchy](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/certification-authority-role)
- [Certificate path and revocation validation](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/configure-certificate-path-validation-revocation-policy)

Related study: [CS-027](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

Further reading: [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Certificate templates

**AD CS certificate template risk**

Certificate templates define issuance and purpose constraints. Enterprise CA settings, template settings and relying-party validation form separate parts of the trust system. A template marked risky by a security product requires validation of the current configuration, publication, effective enrollment scope and patch context. Microsoft distinguishes ownership problems and enrollment-policy problems in its posture assessments; they should not be reported as a single interchangeable weakness.

**Concept diagram:** Certificate policy → CA issuance → Relying-party validation

**Worked example:** Fictional evidence: an authentication template has an obsolete owner and the CA team cannot supply current issuance records. Report the ownership defect and audit evidence gap separately. Remediation should preserve legitimate enrollment and authentication; a successfully issued certificate alone is not proof of successful account access.

**Knowledge check:** Why is a certificate scanner's finding not proof of account compromise?

**Answer:** It reports a potential configuration exposure. Issuance, trust validation, mapping, and real authorization require separate evidence.

**How it works:** Templates describe issuance policy, intended purposes and enrollment requirements. A published template has a business purpose and owner.

**Risk:** Unjustified certificate policy or administration can weaken identity assurance.

**Evidence:** Template inventory, owner, approved purposes, issuance requirements and enrollment population.

**Detection:** Review template and CA configuration changes; correlate issuance records with approved activity.

**Hardening and validation:** Restrict unnecessary template control, preserve normal enrollment and verify approved fixes.

**Learning exercise:** Compare an ordinary test template to a fictional employee authentication requirement.

**Threat context — Authentication certificate abuse (T1649):** Authentication certificates can represent durable identity credentials. In an AD CS environment, a weakness in issuance policy, key custody or identity mapping may undermine the relying party's assurance. These surfaces are distinct; an ESC classification is a configuration observation, not proof that an identity was impersonated.

**Investigation:** Correlate CA request/issuance records with approved enrollment, certificate metadata and identity authentication telemetry. Confirm the template, issuing CA, mapping policy, software version and actual affected scope. No single issuance event establishes misuse.

**Protection:** Review current Microsoft certificate posture findings and independently validate ownership, template policy, CA protection and legitimate authentication. Coordinate certificate incident response with PKI owners.

- [MITRE ATT&CK T1649](https://attack.mitre.org/techniques/T1649/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0240/)
- [Certificate posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)

**Topic references**

- [Certificate security posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)
- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

Related study: [CS-027](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-ie/defender-for-identity/security-assessment) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

Further reading: [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Certificate mapping

**Version-aware certificate authentication**

A certificate can be correctly signed and still fail identity mapping. Microsoft's KB5014754 describes stronger certificate-to-account mapping requirements; in Full Enforcement mode, authentication is denied if the certificate cannot meet strong-mapping criteria. Review installed updates and applicable mapping policy before using historical findings. Do not weaken enforcement to reproduce an old lab. Retest normal authorized certificate-based sign-in with PKI and directory owners.

**Concept diagram:** Certificate issuance → Identity mapping → Relying-party decision

**Worked example:** A fictional CA issues a public test certificate, but the normal authentication test returns a mapping error. Record issuance as successful and mapping as failed in that test context. Review the applicable enforcement guidance separately from template policy.

**Knowledge check:** An old assessment labels a template risky, but a current authorized authentication test fails. What does that establish?

**Answer:** Only the observed failure in that test context. Review template exposure and mapping requirements independently; do not claim either compromise or complete remediation from one result.

**How it works:** A relying party maps a certificate to an identity under applicable trust and mapping policy. Issuance is not proof of successful logon.

**Risk:** Outdated mapping assumptions may lead to incorrect risk judgments or weak identity assurance.

**Evidence:** DC build and update records, mapping configuration and normal certificate-authentication evidence.

**Detection:** Review authentication events and certificate mapping errors in their version-specific context.

**Hardening and validation:** Follow current Microsoft certificate mapping guidance and test legitimate authentication after changes.

**Learning exercise:** Distinguish a valid certificate, a trusted chain and successful identity mapping in a synthetic example.

**Topic references**

- [KB5014754](https://support.microsoft.com/help/5014754)
- [Windows hardening timeline](https://support.microsoft.com/en-us/servicing/os/windows/2024/02/latest-windows-hardening-guidance-and-key-dates)

Related study: [CS-027](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://support.microsoft.com/help/5014754) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

Further reading: [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### CA audit & enrollment channels

**Certificate service telemetry and endpoint assurance**

AD CS audit visibility depends on CA audit configuration and event collection. Certificate request and issuance events describe different lifecycle actions and must be correlated using the issuing CA and request context. Enrollment endpoints are also separate security surfaces: review their authentication configuration and protected transport with service owners. A missing event can mean the audit category, forwarding or retention is incomplete.

**Concept diagram:** Approved request → CA audit → Central monitoring

**Worked example:** Fictional evidence: a legitimate request appears in CA records, but the central SIEM has no corresponding issuance event. Investigate the source audit, forwarding, parsing and retention before declaring an incident. Record the approved normal enrollment test and expected evidence.

**Knowledge check:** Can a CA issuance event establish that a certificate was used for sign-in?

**Answer:** No. It records issuance; authentication evidence must come from the relying service or identity system.

**How it works:** CA auditing and enrollment services provide distinct evidence and configuration surfaces. Audit availability depends on configuration and collection.

**Risk:** Unmonitored issuance and unnecessarily exposed enrollment services can reduce assurance.

**Evidence:** CA audit policy, approved enrollment endpoints, issuance records and sensor coverage.

**Detection:** Correlate ordinary certificate requests and issuance with events 4886/4887 when enabled.

**Hardening and validation:** Disable unused enrollment services through approved change and validate normal issuance and log ingestion.

**Learning exercise:** Match a fictional approved request to an issuance record; record missing logs as unknown.

**Topic references**

- [Certificate security posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)
- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

Related study: [CS-028](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

Further reading: [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)

### Certificate posture assessment

**Certificate assessment and evidence completeness**

Microsoft Defender for Identity distinguishes template and CA-related posture assessments. Template ownership, enrollment policy, CA configuration, endpoint security and identity mapping are separate controls. Sensor coverage and configuration determine which assessments are available. A scanner warning requires a scoped review, not an automatic compromise claim.

**Concept diagram:** CA and template inventory → Posture observation → Independent validation

**Worked example:** A fictional report identifies an obsolete template owner and has no results for a second CA. Validate ownership against the approved business owner. Mark the second CA as an assessment coverage gap and retest legitimate issuance after approved remediation.

**Knowledge check:** Does a clean posture dashboard prove every CA is secure?

**Answer:** No. Verify scope, sensor coverage, applicability and effective configuration.

**How it works:** Certificate posture review distinguishes template policy, CA configuration, endpoint protections, mapping and host security.

**Risk:** A scanner result may be incomplete or version-dependent; issuance alone is not proof of identity access.

**Evidence:** Approved template and CA baselines, OS builds, patch state and assessment coverage.

**Detection:** Compare posture findings with independently collected configuration and current vendor guidance.

**Hardening and validation:** Validate applicability, assign remediation owners and retest ordinary enrollment.

**Learning exercise:** Classify a fictional certificate assessment as confirmed, not applicable or insufficient evidence.

**Topic references**

- [Certificate security posture](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)
- [Identity posture assessments](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment)

Related study: [CS-027](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Academy guide](../textbook/ADCS-FIELD-GUIDE.md)

Further reading: [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### CA key custody & revocation

**Certificate revocation and trust continuity**

Certificate revocation withdraws trust in an issued certificate before normal expiry. CRL publication and OCSP availability affect how relying parties obtain status, while key custody protects the CA's signing authority. A CA can publish a new CRL without proving that every distribution endpoint serves the current data. Test public endpoint availability and ordinary certificate validation independently of sensitive key operations.

**Concept diagram:** CA lifecycle → Published status → Relying-party validation

**Worked example:** A fictional CA reports successful CRL publication, but an approved client cannot retrieve the current list. Record a distribution or availability gap, verify the configured endpoint and coordinate the CA and web service owners. Do not infer key compromise from a stale list alone.

**Knowledge check:** Why is a successful CRL publication operation not a complete validation?

**Answer:** Relying systems must retrieve and evaluate the current revocation information through their actual trust configuration.

**How it works:** CA private keys are sensitive trust anchors. Certificate revocation, key protection, backup and service continuity are distinct controls.

**Risk:** Loss of key integrity can affect trust beyond one account; revocation and recovery may require coordinated action.

**Evidence:** Approved key custody controls, backup and recovery procedures, CRL or OCSP publication health, ownership and audit.

**Detection:** Review CA administrative activity and approved key lifecycle events without accessing key material.

**Hardening and validation:** Protect CA key custody, restrict administration and test revocation availability and normal certificate validation.

**Learning exercise:** Assess a fictional expired CRL record and distinguish service availability from key compromise.

**Topic references**

- [Certificate revocation and CRL publication](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/operate-certificate-revocation-crl-cdp)
- [Certificate path and revocation validation](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/configure-certificate-path-validation-revocation-policy)

Related study: [CS-027](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority) · [Academy guide](../cheatsheets/PKI-REFERENCE.md)

Further reading: [Certificate security posture](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates) · [Windows audit configuration](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

## Protection

### Privileged workstations

**Privileged workstations and administrative tiers**

The AD tier model separates administrative identities, trusted workstations and managed assets. Intermediate management infrastructure can inherit sensitive trust dependencies. A dedicated privileged workstation is useful only when the actual administrative workflow respects the boundary. Assess identity use and management routes alongside endpoint configuration.

**Concept diagram:** Dedicated identity → Trusted admin workstation → Tier-matched resource

**Worked example:** A directory administrator owns a hardened workstation but routinely performs privileged work from a general-purpose computer. Record the difference between available protective infrastructure and actual practice. Check approved operational workflows and access evidence.

**Knowledge check:** Does deployment of a PAW alone prove effective tier separation?

**Answer:** No. Identities, management devices, intermediate systems and resource scope must follow the intended boundary.

**How it works:** Dedicated administrative workstations isolate privileged operations from ordinary browsing and productivity activity.

**Risk:** Shared administrative contexts can undermine the intended separation of trust and credentials.

**Evidence:** Approved admin device inventory, access policy, endpoint baseline and owner.

**Detection:** Review unexpected privileged sign-ins and device compliance changes.

**Hardening and validation:** Use protected administration, dedicated identities and hardened management endpoints.

**Learning exercise:** Draw a fictional admin workflow and identify approved device and role boundaries.

**Topic references**

- [AD DS tier model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model)
- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### ITDR & telemetry

**Identity detection: distinguish facts from hypotheses**

Windows security events are generated according to the audit policy and, for some directory operations, object auditing. Event 4662 denotes a directory-object operation; event 5136 describes directory-object modification. They are not attack signatures by themselves. Group events, logon records, endpoint alerts and cloud audit should be joined by time, actor, resource and approved administrative context. Forwarding and parser coverage must be tested.

**Concept diagram:** Source event → Collection & normalization → Analyst decision

**Worked example:** Fictional evidence: an unexplained 5136 event occurs just after a failed logon. Adjacent timestamps alone do not demonstrate causation. Retrieve the relevant object context and change ticket, check time normalization and retain competing explanations. Escalate if privileged scope or supporting evidence warrants it.

**Knowledge check:** What does a missing 4662 record establish?

**Answer:** Nothing about whether an action occurred unless the applicable audit and collection coverage has been established.

**How it works:** Identity detection and response combines authentication, directory, endpoint and cloud activity in context.

**Risk:** Incomplete visibility can hide unauthorized changes; a single alert is not evidence of confirmed compromise.

**Evidence:** Audit policy, sensor coverage, central ingestion, retention and benign test events.

**Detection:** Correlate actor, target, time, source, result and change approval; preserve uncertainty.

**Hardening and validation:** Validate telemetry through normal test events and documented response playbooks.

**Learning exercise:** Build a timeline using five fictional records and distinguish fact from inference.

**Topic references**

- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [Directory change audit](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/audit-directory-service-changes)

Related study: [CS-034](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://attack.mitre.org/detectionstrategies/DET0174/) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Forest recovery

**Forest recovery is a trust-restoration problem**

An AD recovery plan should contain topology, DC roles, backup status, trust relationships and accountable teams. Microsoft recommends regular practice, at least annually. Recovery decisions depend on the actual incident and whether backups are trustworthy; the standard recovery guide is not a complete incident-response prescription for a compromised forest. Coordinate identity incident specialists and business owners before asserting that restored services are safe.

**Concept diagram:** Known-good backup → Supported restoration → Independent acceptance

**Worked example:** Fictional evidence: the backup console reports success, but the organization has no isolated restore test. Record backup creation separately from recoverability. Define acceptance tests for directory service health, DNS, normal authentication and critical application dependencies. Document independent approval.

**Knowledge check:** Why is restoring a DC from backup not sufficient to close a security incident?

**Answer:** The backup may not be trustworthy, related identity dependencies may remain affected, and the original control gap may still exist.

**How it works:** Supported recovery requires known-good backups, dependency planning and verified restoration of identity services.

**Risk:** A successful backup job alone does not establish recoverability or trust.

**Evidence:** Protected backup inventory, restore-test evidence, owners and recovery objectives.

**Detection:** Review changes to backup administration and restoration readiness.

**Hardening and validation:** Isolate recovery authority and test supported restore procedures in a dedicated environment.

**Learning exercise:** Create a synthetic recovery acceptance checklist for DNS, replication and normal logon.

**Topic references**

- [Forest recovery planning](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan)
- [Recovery scope and limitations](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-identify-the-problem)
- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

Related study: [CS-024](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### CVE applicability & patch evidence

**CVE lifecycle: affected build, update and retest**

CVE identifiers are references to disclosed vulnerabilities. Applicability depends on vendor-defined affected products and versions, not the name of a role alone. For example, Microsoft published an AD CS update addressing CVE-2026-54121 on July 14, 2026. Assess the advisory, inventory, superseding updates and supporting evidence; do not assume that a host is vulnerable simply because it runs a CA.

**Concept diagram:** Vendor advisory → Asset applicability → Verified update

**Worked example:** A fictional CA has a dated OS inventory, but no verified installed update evidence. The advisory is relevant to its product family; actual patch status remains unknown. Request an approved inventory report and compare it with the vendor advisory before assigning closure.

**Knowledge check:** Can a scanner's detection timestamp establish whether the remediation is installed today?

**Answer:** No. Verify current product/build and update evidence, including supersedence and the scanner's collection date.

**How it works:** A vulnerability identifier describes a published issue, not proof that every server is affected. Microsoft documented Certighost CVE-2026-54121 as an AD CS elevation-of-privilege issue with a July 2026 update.

**Risk:** Incomplete patch inventory and outdated product assumptions can misstate exposure.

**Evidence:** Vendor advisory, affected product/build, installed update, verification date and owner.

**Detection:** Monitor vendor advisories and confirm installed updates through approved inventory.

**Hardening and validation:** Use supported security updates and verify applicability with the service owner.

**Learning exercise:** Compare a fictional patch inventory to the vendor advisory; mark missing version data unknown.

**Topic references**

- [Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-54121)
- [Microsoft Defender research](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861)

[Primary reference](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861) · [Academy guide](../assessment/ENTERPRISE-PRACTICUM.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Audit coverage validation

**Audit policy and collection validation**

Windows audit categories determine which events are generated. Directory object operations may also require appropriate object auditing. Forwarding, retention, parsing and sensor coverage add further dependencies. A security team should establish the expected visibility of ordinary approved events before interpreting an absence of telemetry.

**Concept diagram:** Source audit → Forwarding and parsing → Verified central event

**Worked example:** An approved group membership change appears in Event Viewer but not in the central SIEM. The source record exists; central collection has not been verified. Review forwarding and parsing independently and record the unresolved visibility issue.

**Knowledge check:** Can a SIEM with no alerts establish that unauthorized changes did not occur?

**Answer:** No. Audit coverage and detection logic must be validated independently.

**How it works:** Audit settings, event forwarding, sensors, retention and time synchronization are separate dependencies. Automatic auditing has sensor-version and server-role constraints.

**Risk:** Missing telemetry can hide activity; absence of events is not absence of an incident.

**Evidence:** Audit configuration, source inventory, sensor version, ingestion and retention evidence.

**Detection:** Generate ordinary authorized test events and confirm they appear in the approved monitoring platform.

**Hardening and validation:** Define required log coverage and test it periodically.

**Learning exercise:** Given a fictional CA test event absent from the SIEM, list collection stages to validate.

**Topic references**

- [Windows event auditing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [Advanced audit policy](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/advanced-audit-policy-configuration)

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

### Recovery acceptance criteria

**Recovery acceptance is independent of backup success**

A recovery plan addresses forest-wide identity dependencies, not just files. Microsoft documents supported forest restoration procedures and cautions against unsupported system-state restoration onto a new Windows installation. Establish a trustworthy restore point with incident responders, supported recovery scope, owners and measurable acceptance criteria. Ordinary logons, DNS, replication, applications and audit collection each require validation.

**Concept diagram:** Recovery approval → Supported restoration → Acceptance tests

**Worked example:** A fictional restore rehearsal meets the target recovery time but one dependent application cannot authenticate. Record restoration as incomplete for that application; the identity service and application acceptance criteria are distinct.

**Knowledge check:** What is the difference between recovery time and recovery confidence?

**Answer:** Recovery time measures duration; confidence depends on trustworthy restoration and verified acceptance evidence.

**How it works:** Recovery requires a supported plan, known-good backups, independent restore evidence and service validation.

**Risk:** A successful backup job alone does not establish that identity can be safely restored.

**Evidence:** Recovery owners, protected backups, dated restore test and acceptance criteria.

**Detection:** Track changes to backup administration and test results.

**Hardening and validation:** Rehearse supported recovery in isolation; validate DNS, replication and normal logon.

**Learning exercise:** Write a synthetic acceptance record with separate backup and restoration results.

**Topic references**

- [Forest recovery scope](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)
- [Recovery procedures](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-procedures)

Related study: [CS-024](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Local administrator rotation

**Validate local administrator rotation without reading passwords**

Windows LAPS can manage local account passwords on supported AD-joined and Entra-joined devices, with configuration-dependent backup targets. A policy assignment does not establish successful password backup or rotation. Compare inventory, effective policy, authorized readers, relevant operational events and rotation status. Native Windows LAPS and legacy configurations have different capabilities.

**Concept diagram:** Device policy → Rotation evidence → Coverage decision

**Worked example:** A fictional device receives the policy but its last successful rotation is older than the approved interval. Classify it as a lifecycle gap pending device health and policy investigation. No password value is required for this exercise.

**Knowledge check:** Can a successful policy deployment be reported as successful rotation?

**Answer:** No. Validate actual rotation or backup status and the intended scope.

**How it works:** Windows LAPS can manage local administrator password rotation and backup according to supported policies. Evidence of rotation is separate from password retrieval.

**Risk:** Unmanaged local accounts and unjustified reader permissions reduce endpoint assurance.

**Evidence:** Applicable policy, authorized readers, rotation metadata and device coverage.

**Detection:** Review LAPS operational events and changes to policy or read authorization.

**Hardening and validation:** Validate rotation and scope without collecting password values.

**Learning exercise:** Classify fictional endpoint rotation records and mark missing evidence unknown.

**Topic references**

- [Windows LAPS](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview)
- [LAPS policy settings](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings)

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Endpoint credential protection

**Credential Guard: what it protects and what it cannot establish**

Credential Guard uses virtualization-based isolation to protect supported authentication secrets. Microsoft documents default enablement on eligible Windows 11 and Windows Server 2025 systems, subject to deployment conditions. It does not turn a DC into a trusted endpoint after compromise, and it does not replace protection for directory databases, backups, privileged identities or application credentials. Verify actual configuration rather than inferring protection from the OS version.

**Concept diagram:** Managed endpoint → VBS isolation → Protected authentication

**Worked example:** Fictional evidence: one managed workstation has verified VBS and Credential Guard state; a second has an OS that supports the feature but no effective-state evidence. Classify the second as unknown rather than compliant. Compare security controls against the approved endpoint inventory.

**Knowledge check:** Does supported hardware prove Credential Guard is running?

**Answer:** No. Verify actual effective state and relevant policy, and document exceptions or unsupported systems.

**How it works:** Windows credentials and authentication material have distinct storage and runtime protections. Credential Guard and LSA protection are defense-in-depth features, not substitutes for protected administration.

**Risk:** Loss of endpoint integrity can affect credential confidentiality; a protection setting alone does not establish that every credential is safe.

**Evidence:** Supported OS and hardware, effective security configuration, endpoint coverage and approved exceptions.

**Detection:** Correlate endpoint credential-access alerts with identity and device context; do not collect credential material for the exercise.

**Hardening and validation:** Enable supported credential protections, restrict unnecessary local administrators and validate application compatibility.

**Learning exercise:** Compare fictional endpoint protection records and classify unsupported hardware separately from a missing control.

**Threat context — LSASS credential exposure (T1003.001):** The Local Security Authority process handles sensitive authentication functions. Unauthorized access to its memory can threaten credential confidentiality. Credential Guard, LSA protection and protected administrative workflows are complementary controls; none establishes complete endpoint integrity by itself.

**Investigation:** Correlate endpoint security alerts with approved diagnostic activity, device role, account scope and identity logs. Do not treat a legitimate signed process or a process-access event in isolation as proof of compromise.

**Protection:** Use supported credential protection features, restrict local administrative access, separate privileged identities and follow incident response procedures when exposure is suspected.

- [MITRE ATT&CK T1003.001](https://attack.mitre.org/techniques/T1003/001/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0363/)
- [Credential Guard](https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/)

**Topic references**

- [Credential Guard](https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/)
- [Securing domain controllers](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

Related study: [CS-036](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/) · [Academy guide](../cheatsheets/EXPOSURE-WORKFLOW.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Directory database & backup confidentiality

**Protecting directory and recovery data**

System-state backup and directory database records contain sensitive identity material. Protect access to both live DCs and backup infrastructure through distinct ownership, approved access and retention. Recovery evidence should establish that a backup can be restored through supported procedures; it should not expose database contents in reports. A compromised backup service can change the confidence of the available recovery points.

**Concept diagram:** Directory service → Protected backup → Recovery authority

**Worked example:** A fictional backup service reports successful jobs, but audit evidence shows an unexplained access-policy change. Escalate backup integrity and confidentiality concerns, identify the responsible owner and validate recovery assumptions before selecting a restore point.

**Knowledge check:** Does encrypting a backup resolve every backup-administration concern?

**Answer:** No. Key custody, access authorization, integrity, isolation and recovery testing also matter.

**How it works:** Directory database and system-state backup material are highly sensitive identity assets. Access to backups requires independent governance.

**Risk:** Unauthorized access to sensitive backups can affect forest-wide confidentiality and recovery trust.

**Evidence:** Backup access policy, encryption, storage location, approved administrators and access audit; no database contents needed.

**Detection:** Review unusual backup access, changes to backup permissions and DC integrity alerts.

**Hardening and validation:** Protect backups with independent administration, access restrictions and supported recovery processes.

**Learning exercise:** Classify a fictional backup access review without opening any sensitive database.

**Threat context — NTDS directory data exposure (T1003.003):** The AD database and associated recovery data are sensitive assets. Unauthorized acquisition can have a broad confidentiality impact, distinct from a single compromised endpoint. The recovery team must consider the integrity and access history of protected backups as well as live DCs.

**Investigation:** Review authorized backup and recovery activities, endpoint integrity alerts and access-policy changes with the responsible identity and backup teams. Determine which systems and time periods are actually supported by evidence.

**Protection:** Restrict and monitor backup access, maintain protected recovery infrastructure, and use supported forest recovery and credential response procedures where warranted.

- [MITRE ATT&CK T1003.003](https://attack.mitre.org/techniques/T1003/003/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0586/)
- [Forest recovery](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)

**Topic references**

- [System-state backup](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-backing-up-system-state)
- [Forest recovery scope](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)

Related study: [CS-036](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan) · [Academy guide](../labs/PRACTICAL-WORKBOOK.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

### Identity change integrity

**Directory changes and administrative context**

Event 5136 records eligible directory object modifications. Microsoft documents that a single modification can generate separate old-value and new-value events; related records may share correlation identifiers. Interpretation requires the object, attribute, actor, timestamps, audit configuration and approved administrative context. A security-sensitive change is not necessarily malicious. Cloud audit records use different schemas and need separate interpretation.

**Concept diagram:** Approved change → Audit correlation → Effective state

**Worked example:** A fictional directory change has a removed-value and added-value record with a matching correlation identifier. Count it as one possible administrative action, compare the approval and inspect the resulting object state. Do not inflate incident counts by treating each record as a separate intrusion.

**Knowledge check:** Why can one modification produce more than one directory audit event?

**Answer:** The audit may describe removal and addition separately; correlation and object context help reconstruct the change.

**How it works:** Changes to authentication methods, directory objects and trust configuration are sensitive administrative operations. Change auditing needs baseline context.

**Risk:** Unauthorized durable identity changes may persist after a password reset.

**Evidence:** Approved change tickets, actor and target records, before/after configuration and affected scope.

**Detection:** Correlate directory change events and cloud audit logs with authorized administration; log availability varies.

**Hardening and validation:** Restrict sensitive changes, review privileged access and validate incident containment across affected identity types.

**Learning exercise:** Compare fictional approved and unexplained identity changes and propose a response decision.

**Threat context — Account manipulation and durable access (T1098):** Account manipulation covers unauthorized identity changes that may affect authorization or persistence. Directory objects, app credentials and privileged role assignments require separate governance; changing a user password does not establish that every related identity change has been reversed.

**Investigation:** Compare actor, target, before/after state and approval. Investigate changes to sensitive accounts and app identities in the correct audit source. Distinguish authorized recovery from an unexplained change.

**Protection:** Review affected human and application identities independently and confirm that approved permissions and authentication methods have been restored.

- [MITRE T1098](https://attack.mitre.org/techniques/T1098/)
- [Directory change auditing](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/audit-directory-service-changes)

**Topic references**

- [Event 5136 reference](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-5136)
- [Directory change auditing](https://learn.microsoft.com/windows/security/threat-protection/auditing/audit-directory-service-changes)

Related study: [CS-030](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack)

### Incident containment & confidence

**Identity containment and independent verification**

Containment scope should include the affected human, device and application identities and relevant resources. Microsoft documents that cloud access revocation can depend on the resource and token behavior. A user account action is therefore not a universal proof of immediate downstream containment. Record what has been authorized, what evidence was observed, which services remain unresolved and who owns validation.

**Concept diagram:** Confirmed incident scope → Approved containment → Verified recovery

**Worked example:** A fictional user is disabled and refresh sessions are revoked, but a business application has no resource-side evidence. Record the identity action as performed, the application outcome as unknown and the resource owner as responsible for verification. Keep the incident open until the required acceptance criteria are met.

**Knowledge check:** Why should incident closure distinguish containment from eradication and recovery?

**Answer:** An action can reduce immediate exposure without establishing that all unauthorized changes are removed or that identity trust is restored.

**How it works:** Incident response separates confirmed facts, hypotheses, containment actions and recovery acceptance. Identity incidents can involve human, device and application identities.

**Risk:** Narrow containment may leave related access active; premature closure may overlook unresolved evidence.

**Evidence:** Incident scope, account and application owners, timeline, authorized containment actions and verified outcomes.

**Detection:** Correlate sign-in, audit, endpoint and resource records; record gaps explicitly.

**Hardening and validation:** Coordinate containment across responsible teams and independently verify restored assurance.

**Learning exercise:** Create a fictional incident status table with confirmed, suspected and unknown observations.

**Topic references**

- [Emergency user access revocation](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)
- [Risk investigation](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-investigate-risk)

Related study: [CS-002](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment) · [Academy guide](../cheatsheets/DETECTION-EVIDENCE.md)

Further reading: [Domain controller hardening](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/securing-domain-controllers-against-attack) · [Windows audit coverage](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)

## Hybrid

### Entra synchronization

**Synchronization versus authentication**

Microsoft Entra Connect Sync and Cloud Sync synchronize selected identity information. Password hash synchronization, pass-through authentication and federation are separately configured sign-in methods with different service dependencies. A synchronized account does not establish that all recent changes have already reached the cloud. Review attribute authority, synchronization scope, service health and the actual authentication method.

**Concept diagram:** Source directory → Synchronization → Cloud directory

**Worked example:** An employee attribute changes in AD but has not appeared in the cloud tenant. Investigate approved synchronization scope and timing before concluding that the cloud identity was altered improperly. Maintain independently protected cloud emergency access.

**Knowledge check:** Does healthy synchronization prove federation or sign-in service health?

**Answer:** No. Authentication and directory synchronization have different functions and dependencies.

**How it works:** Connect Sync and Cloud Sync transfer configured identity attributes; synchronization and authentication are distinct functions.

**Risk:** Unprotected sync infrastructure or unclear source authority can undermine hybrid governance.

**Evidence:** Sync inventory, ownership, scope, health and protected administrative access.

**Detection:** Review sync configuration changes and identity audit for approved activity.

**Hardening and validation:** Protect sync systems as identity infrastructure and verify independent cloud administration.

**Learning exercise:** Map a fictional on-premises OU to a test tenant scope without provisioning or changing a real tenant.

**Topic references**

- [Hybrid authentication methods](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)
- [Password hash synchronization](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-phs)
- [Hybrid resilience](https://learn.microsoft.com/en-us/entra/architecture/resilience-in-hybrid)

Related study: [CS-023](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../cheatsheets/HYBRID-RECOVERY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### AD FS & federation

**Federated identity and application availability**

Federated authentication relies on a configured trusted identity provider to validate sign-in. That trust is distinct from synchronization and application resource authorization. A resilient design records provider integrity, signing-trust governance, monitoring and independent recovery. Changing authentication architecture requires approved design and compatibility review.

**Concept diagram:** Federation provider → Trusted identity assertion → Cloud resource

**Worked example:** A fictional federation service is unavailable, while a cloud application remains operational. Distinguish application health from the ability of users and administrators to authenticate. Review the approved continuity design before making changes.

**Knowledge check:** Does a healthy cloud application demonstrate that its federation provider is healthy?

**Answer:** No. The application and its authentication service have separate dependencies.

**How it works:** Federation allows relying parties to trust identity assertions from an identity provider. Signing and configuration integrity are essential.

**Risk:** A compromised identity provider can undermine downstream authentication assurance.

**Evidence:** Federation design, key custody, approved trust configuration and service health.

**Detection:** Monitor unauthorized federation configuration changes and anomalous sign-in activity.

**Hardening and validation:** Protect federation administration and coordinate provider-supported recovery.

**Learning exercise:** Explain why restoring an application does not establish restored federation trust.

**Threat context — Hybrid identity authentication integrity (T1556.007):** Federation and hybrid authentication services participate in establishing identity trust. Unauthorized changes to authentication infrastructure can affect relying services even when ordinary endpoint controls remain operational.

**Investigation:** Review configuration changes and service-integrity evidence with identity owners; correlate on-premises authentication and cloud audit records. Confirm the deployed authentication method rather than assuming all hybrid tenants use federation.

**Protection:** Protect critical identity infrastructure with separated administrative access, monitor trust changes, and rehearse coordinated recovery using supported procedures.

- [MITRE ATT&CK T1556.007](https://attack.mitre.org/techniques/T1556/007/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0293/)
- [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices)

**Topic references**

- [Hybrid authentication methods](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)
- [Hybrid resilience](https://learn.microsoft.com/en-us/entra/architecture/resilience-in-hybrid)

Related study: [CS-022](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/windows-server/identity/ad-ds/tier-model) · [Academy guide](../textbook/08-hybrid.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Entra access policy

**Verify effective Conditional Access**

The presence of a policy does not establish its enforcement. Use sign-in details to distinguish applied policy decisions, report-only results, device context and the requested resource. Multiple policies may be evaluated for one sign-in. Review exclusions and emergency access before approved enforcement. In a synthetic dataset record policy state, user or workload type, result and the business requirement rather than counting policies.

**Concept diagram:** Sign-in context → Policy evaluation → Resource access

**Worked example:** A fictional employee sign-in succeeds while a report-only policy predicts a block. Inspect the actual policy results, application scope and exclusions before evaluating enforcement. The predicted block alone cannot establish effective protection.

**Knowledge check:** A report-only policy predicts a block. Does this establish that the access attempt was blocked?

**Answer:** No. The predicted decision is not an enforced block. Review the actual sign-in outcome and other applied policies.

**How it works:** Conditional Access evaluates scoped sign-in signals and applies grant requirements; report-only policy does not enforce access.

**Risk:** Unjustified policy exclusions or incomplete coverage can weaken cloud assurance.

**Evidence:** Policy state, targets, exclusions, sign-in results and emergency access design.

**Detection:** Review risky sign-ins and policy change audit, subject to licensing and collection.

**Hardening and validation:** Use strong authentication and approved staged policy deployment.

**Learning exercise:** Classify a synthetic report-only policy against an enforcement requirement.

**Topic references**

- [Sign-in activity details](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-in-log-activity-details)
- [Conditional Access activity logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/how-to-view-applied-conditional-access-policies)
- [Insights and reporting workbook](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)

Related study: [CS-016](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### App & workload identities

**Application identities and permission boundaries**

An application object defines an application; a service principal represents its instance in a directory. Delegated permissions operate with user context, while application permissions authorize the application independently of a signed-in user. Credential type and role scope are separate concerns. An accountable owner, justified permissions and resource-side activity are essential evidence; a user password reset is not a complete app-identity incident response.

**Concept diagram:** Application registration → Tenant service principal → API authorization

**Worked example:** Fictional evidence: an inventory application has an owner and requires read-only access, but its recorded permissions are broader. Identify the business owner and approved requirement before changing grants; verify application function and resource audit after approved remediation.

**Knowledge check:** Why must app-only authorization be reviewed during a user identity incident?

**Answer:** Application identities may have independently granted access; containing the human account alone does not establish application containment.

**How it works:** A service principal represents an application in a tenant. Application permissions and delegated permissions are distinct.

**Risk:** Unjustified grants or unowned applications can create durable access beyond a user session.

**Evidence:** Application ownership, consent inventory, credential expiry metadata and resource audit.

**Detection:** Review app permission changes, workload sign-ins and unauthorized credential changes.

**Hardening and validation:** Require ownership and least privilege; revoke unauthorized grants through approved response.

**Learning exercise:** Compare a fictional application permission record to a stated business purpose.

**Threat context — Unauthorized cloud application credentials (T1098.001):** Cloud applications and service principals have credential and permission lifecycles separate from human accounts. Unapproved changes to an application's credentials or ownership can alter the assurance of its existing access.

**Investigation:** Correlate application audit, owner records, approved credential lifecycle events, workload sign-ins and resource activity. Treat the recorded permission and the observed resource action as distinct facts.

**Protection:** Require accountable application owners, narrowly justified grants, protected credential lifecycle and independent containment verification for affected workloads.

- [MITRE ATT&CK T1098.001](https://attack.mitre.org/techniques/T1098/001/)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

**Topic references**

- [Application and delegated permissions](https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview)
- [Service principal security](https://learn.microsoft.com/en-us/entra/architecture/service-accounts-principal)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

Related study: [CS-002](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

Further reading: [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Phishing-resistant authentication

**MFA registration versus authentication strength**

Authentication strengths in Conditional Access describe which supported methods satisfy a policy requirement. Enrollment counts do not prove that a particular application requires that method. Review policy assignment, resource scope, report-only status, exclusions and actual sign-in evaluation. An emergency access design must remain usable during an authentication outage.

**Concept diagram:** Registered identity → Applied authentication policy → Resource sign-in

**Worked example:** Fictional evidence: all users are registered for a second factor, but the sensitive application is excluded from the relevant policy. The registration metric can pass while enforcement coverage remains a gap. Review the application scope before reporting effective protection.

**Knowledge check:** Can MFA registration be reported as phishing-resistant MFA enforcement?

**Answer:** No. Verify the actual required authentication strength and applied policy outcome for the relevant sign-in.

**How it works:** Authentication strength is not equivalent to registration count. Policy targeting, exclusions and actual sign-in outcomes matter.

**Risk:** Weak or incomplete authentication policy can reduce confidence in user identity.

**Evidence:** Policy state, authentication strength, scope, exclusions and ordinary sign-in evidence.

**Detection:** Review sign-in authentication details and applicable policy outcomes.

**Hardening and validation:** Use supported phishing-resistant methods and staged policy deployment with recovery safeguards.

**Learning exercise:** Compare an enrolled user with a fictional policy evaluation and distinguish registration from enforcement.

**Topic references**

- [Authentication strength policy](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-mfa-strength)
- [Privileged account monitoring](https://learn.microsoft.com/en-us/entra/architecture/security-operations-privileged-accounts)

Related study: [CS-016](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-mfa-strength) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Authentication flow governance

**Device-code authorization and authentication-flow policy**

The OAuth device authorization flow supports devices with constrained input. It is a legitimate flow, distinct from ordinary interactive browser sign-in. The security review concerns whether use is justified, whether the applicable policy covers the flow, and what actual sign-in telemetry shows. A policy in report-only state provides an evaluation, not an enforcement result. Do not infer a malicious session merely from the protocol name.

**Concept diagram:** Approved device client → Identity provider → Authorized application

**Worked example:** Fictional evidence: a business application legitimately needs device authorization, while another has no documented owner or requirement. Review policy scope and actual activity. Any restriction should be staged with application owners and approved compatibility tests.

**Knowledge check:** Does a successful device-code authentication event prove phishing?

**Answer:** No. Verify user intent, application identity, device context and downstream activity before drawing a conclusion.

**How it works:** Device authorization supports input-constrained devices; organizations should review its legitimate use separately from other authentication flows.

**Risk:** Unnecessary or ungoverned authentication flows can weaken assurance.

**Evidence:** Approved use cases, policy state and applicable sign-in records.

**Detection:** Review authentication protocol and sign-in context; confirm telemetry availability.

**Hardening and validation:** Restrict unnecessary flows through approved Conditional Access changes and compatibility tests.

**Learning exercise:** Review a fictional device-code policy in report-only mode against its business requirement.

**Topic references**

- [MSAL authentication flows](https://learn.microsoft.com/en-us/entra/identity-platform/msal-authentication-flows)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

Related study: [CS-004](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-in/entra/identity/conditional-access/policy-block-authentication-flows) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Identity risk & response

**Sign-in risk versus user risk**

Microsoft Entra ID Protection distinguishes the probability that a specific sign-in is unauthorized from the risk associated with a user's identity. A detection may contribute to one or both risk assessments. Policy, licensing and investigation context matter; risk is not proof of malicious behavior. Investigators can provide validated feedback when evidence supports it. Review the actual authentication, user context and downstream activity.

**Concept diagram:** Risk signal → Evidence correlation → Approved response

**Worked example:** A fictional employee signs in during approved travel and receives a risk alert. Travel context may explain the alert but is not sufficient by itself; review the device, application, session and activity evidence. Record the disposition with an accountable reviewer.

**Knowledge check:** Why is dismissing a risk alert different from remediating a compromised account?

**Answer:** Dismissal changes the risk disposition; remediation addresses verified identity exposure and requires independent evidence.

**How it works:** Sign-in risk and user risk are different assessments. Policy behavior depends on licensing, targeting and configuration.

**Risk:** Unreviewed risk signals or overbroad exclusions can undermine response.

**Evidence:** Risk policy configuration, coverage, review records and response ownership.

**Detection:** Correlate identity risk with sign-in, endpoint and authorized activity; avoid assuming every alert is compromise.

**Hardening and validation:** Establish risk response procedures and preserve emergency access.

**Learning exercise:** Classify a synthetic risk alert as requiring investigation, not automatically compromised.

**Threat context — Misuse of valid cloud accounts (T1078.004):** A valid authentication or session can be associated with unauthorized use. Cloud account risk is contextual: the same identity can perform both legitimate and suspicious actions. A risk score or unusual location is a signal, not proof of compromise.

**Investigation:** Compare sign-in details, device and application context, risky-user history, resource operations and known business activity. Record confirmed observations separately from inferred intent.

**Protection:** Use phishing-resistant authentication where supported, apply scoped policy, monitor sensitive resource changes and verify incident containment with owners.

- [MITRE ATT&CK T1078.004](https://attack.mitre.org/techniques/T1078/004/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0546/)
- [Risk investigation](https://learn.microsoft.com/azure/active-directory/identity-protection/howto-identity-protection-investigate-risk)

**Topic references**

- [Risk investigation](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-investigate-risk)
- [Risk-based policies](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies)

[Primary reference](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Workload Conditional Access

**Workload policy verification**

User-based authentication policy does not establish workload identity coverage. Workload Conditional Access has its own supported identity types, policy scope and license requirements. Microsoft documents service principal sign-in logs and report-only evaluation for supported workload policies. Compare the intended service identity with the actual policy assignment and resource behavior. Keep configuration testing limited to the approved test tenant.

**Concept diagram:** Service principal → Workload policy → Resource decision

**Worked example:** A fictional employee policy is enforced, but the application service principal has no recorded workload-specific policy evidence. Assess the workload separately and document supported identity types, applicable licensing and actual sign-in outcomes.

**Knowledge check:** A user MFA policy is enforced for all employees. Does that prove an application-only service principal is governed by it?

**Answer:** No. Workload authorization and applicable workload policy must be assessed separately.

**How it works:** Workload identity controls differ from user policies; supported service principals require direct targeting for applicable policies.

**Risk:** Assuming user MFA covers non-human identities can create governance gaps.

**Evidence:** Workload inventory, applicable license, direct policy assignments and sign-in evidence.

**Detection:** Review workload sign-in outcomes and policy evaluation where supported.

**Hardening and validation:** Apply supported workload-specific controls and verify application continuity.

**Learning exercise:** Compare fictional user and workload policies and identify coverage differences.

**Topic references**

- [Conditional Access for workload identities](https://learn.microsoft.com/azure/active-directory/conditional-access/workload-identity)
- [Conditional Access reporting](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)

Related study: [CS-019](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Session & token lifecycle

**Continuous access evaluation and session containment**

Continuous access evaluation allows supported resources and clients to respond to critical identity events. The actual enforcement effect depends on resource and client support. Sign-in, token validity and resource authorization are separate evidence categories. Avoid promising universal immediate session termination after an administrative action.

**Concept diagram:** Identity event → Supported session evaluation → Resource enforcement

**Worked example:** An account is contained but one application owner has not verified whether the affected session has ended. Record containment at that resource as unknown until its observed behavior is established.

**Knowledge check:** Does a revocation request prove every application session has ended?

**Answer:** No. Validate actual resource behavior and supported session enforcement.

**How it works:** Token validity, session revocation and resource-side enforcement are separate. Continuous access evaluation has specific resource and client support.

**Risk:** Assuming every resource immediately enforces every revocation can misstate residual risk.

**Evidence:** Session policy, supported resources, revocation procedures and normal sign-in evidence.

**Detection:** Review identity and resource activity after authorized session containment.

**Hardening and validation:** Use supported controls and validate actual behavior in an approved test tenant.

**Learning exercise:** Explain why a fictional account reset does not establish every application session has ended.

**Threat context — Stolen web sessions and alternate authentication (T1550.004):** Web session credentials represent an authenticated context and may remain usable according to resource and session policy. Session compromise differs from password compromise, and containment must consider resource-specific behavior. A valid session or a successful MFA record is not proof that later activity was authorized.

**Investigation:** Review sign-in and resource audit, session context, device signals and approved activity. Determine whether observed activity is attributable to the intended user; note gaps in resource-side logging.

**Protection:** Use supported session controls, strong authentication and device protection; validate containment with the resource owner.

- [MITRE T1550](https://attack.mitre.org/techniques/T1550/)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

**Topic references**

- [Continuous access evaluation](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation)
- [Resilience with CAE](https://learn.microsoft.com/en-us/entra/architecture/resilience-with-continuous-access-evaluation)

Related study: [CS-016](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### PIM & privileged role lifecycle

**Privileged identity: eligibility versus effective role access**

PIM can manage eligible and active assignments, time constraints and activation requirements. An eligible assignment does not necessarily grant active permissions at a given time. Directory roles and resource roles have separate scopes. Monitor privileged accounts, role changes and authentication-method updates together with documented authorization. Emergency accounts require separate protected access and monitoring.

**Concept diagram:** Eligible assignment → Authorized activation → Scoped role access

**Worked example:** Fictional evidence: an administrator has a time-bound eligible role; another has a permanent active role without a current business justification. Record the assignment type and scope. Validate approved remediation and ensure independent emergency access remains available.

**Knowledge check:** Is an eligible directory administrator necessarily able to modify an Azure subscription?

**Answer:** No. Active role state and the target authorization system must be evaluated independently.

**How it works:** Microsoft Entra Privileged Identity Management supports eligible and active assignments, activation controls and review. Directory roles and Azure resource roles differ.

**Risk:** Permanent or unexplained privileged assignments can undermine least privilege.

**Evidence:** Eligible and active assignments, scope, expiration, approved activation settings and applicable license.

**Detection:** Review role assignment and activation audit, with time and business context.

**Hardening and validation:** Use appropriately scoped time-bound access, protect admin identities and review emergency access separately.

**Learning exercise:** Classify fictional eligible and active assignments; identify the one with missing business justification.

**Threat context — Unauthorized additional cloud roles (T1098.003):** Additional cloud roles may change what a principal can administer. This is distinct from adding a credential. Eligible assignments, active assignments and resource authorization need separate interpretation; privilege scope must be established from the actual role and target resource.

**Investigation:** Compare role changes, activation records, approved requests and actual scope. Legitimate just-in-time administration should not be treated as a threat without context.

**Protection:** Use time-bound, least-privilege administration and monitor privileged role changes; verify emergency access separately.

- [MITRE T1098.003](https://attack.mitre.org/techniques/T1098/003/)
- [Privileged account monitoring](https://learn.microsoft.com/en-us/entra/architecture/security-operations-privileged-accounts)

**Topic references**

- [Privileged account monitoring](https://learn.microsoft.com/en-us/entra/architecture/security-operations-privileged-accounts)
- [Emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)

Related study: [CS-006](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure) · [Academy guide](../textbook/10-governance.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Application consent governance

**Consent grants and independent application access**

Consent authorizes a defined permission, not every possible action of an application. Delegated grants and app-only grants have different contexts. Review the application object and tenant-local service principal, approved purpose, grants and ownership. Permission changes and credential lifecycle events deserve monitoring; legitimate app activity must be distinguished from unexpected behavior by resource and business context.

**Concept diagram:** Business authorization → Consent grant → Resource enforcement

**Worked example:** Fictional evidence: an application requests a permission unrelated to its stated purpose. Document the permission category and business justification. With the owner, establish whether the grant is approved, remove unjustified access through change control, and verify normal function afterward.

**Knowledge check:** Does removing an application owner automatically revoke its existing permissions?

**Answer:** Do not assume so. Inspect the actual service principal and permission grants; verify changes with the resource owner.

**How it works:** Consent establishes application authorization; delegated and application permissions differ. App ownership and resource authorization remain distinct.

**Risk:** Unjustified application grants can persist independently of a human password reset.

**Evidence:** Application ownership, consent inventory, business requirement and permission review records.

**Detection:** Review app permission and consent changes with workload sign-ins and resource audit.

**Hardening and validation:** Restrict unnecessary grants and require accountable owners; retest approved application operations.

**Learning exercise:** Compare a fictional application's approved purpose with its recorded grants and document discrepancies.

**Threat context — Additional cloud credentials and application authorization (T1098.001):** Unauthorized credentials added to cloud identities can undermine the lifecycle of otherwise legitimate applications. Credentials authenticate an application; grants authorize its access. Both need independent review during investigation.

**Investigation:** Review approved credential and permission changes, workload sign-ins, and resource activity. A new application credential may be an authorized rotation, so compare ownership and change records.

**Protection:** Require owner approval, maintain credential lifecycle inventory and verify application permissions and service operation following containment.

- [MITRE T1098.001](https://attack.mitre.org/techniques/T1098/001/)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

**Topic references**

- [Consent troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/troubleshoot-consent-issues)
- [Application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)

Related study: [CS-019](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Academy guide](../cheatsheets/WORKLOAD-IDENTITY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Guest & cross-tenant governance

**External identity and cross-tenant claims**

Cross-tenant access settings govern inbound and outbound collaboration with other Microsoft Entra organizations. Configured policies can accept specific partner MFA or device claims. This does not independently grant access to every local resource. External identities require ownership, justified access and a lifecycle review.

**Concept diagram:** Partner identity → Cross-tenant trust policy → Local resource authorization

**Worked example:** A contractor's project has ended but their guest identity remains. Determine whether current resource access is still justified, inspect applicable partner settings and coordinate approved lifecycle action. Avoid assuming that the object alone proves active access.

**Knowledge check:** Does accepting a partner MFA claim grant access to all local resources?

**Answer:** No. Authentication assurance and resource authorization remain separate.

**How it works:** External collaboration introduces identities from other organizations. Cross-tenant settings, resource authorization and lifecycle controls serve distinct purposes.

**Risk:** Unreviewed guest access and unclear partner trust can expose resources beyond the intended business scope.

**Evidence:** Approved partner inventory, guest owners, access reviews and cross-tenant settings.

**Detection:** Review guest invitations, external access and changes to partner policy.

**Hardening and validation:** Use scoped collaboration, periodic access reviews and documented partner governance.

**Learning exercise:** Review a fictional guest roster containing an expired project and an active partner.

**Topic references**

- [Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)
- [Conditional Access for external users](https://learn.microsoft.com/en-us/entra/external-id/authentication-conditional-access)

[Primary reference](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Device identity & compliance

**Device identity, management and compliance**

Registration and join establish device identity relationships; compliance is a separate evaluation under applicable management policy. Conditional Access can evaluate supported device claims. External tenant claim trust is configurable. Report registration, management, compliance and effective sign-in outcomes separately.

**Concept diagram:** Device identity → Compliance evaluation → Applied access policy

**Worked example:** A personally owned device is registered, but its compliance evidence is missing. Mark the compliance result unknown and inspect actual sign-in policy evaluation for the business resource.

**Knowledge check:** Does registration establish that a device is compliant?

**Answer:** No. Registration, management and compliance are separate states.

**How it works:** Device registration, join state and compliance are distinct concepts. Conditional Access can use device context where supported.

**Risk:** Treating a registered device as automatically compliant can misstate assurance.

**Evidence:** Device inventory, join state, ownership, compliance policy and actual sign-in outcomes.

**Detection:** Correlate device changes with identity and endpoint activity.

**Hardening and validation:** Use supported device governance and verify policy evaluation rather than relying on registration alone.

**Learning exercise:** Classify a fictional registered device with unknown compliance as insufficient evidence.

**Threat context — Unauthorized device registration (T1098.005):** A device registration establishes an identity relationship, not necessarily device compliance or ownership assurance. Unauthorized changes to device identity can undermine the intended access governance of a tenant.

**Investigation:** Review registration and ownership changes alongside authentication details and approved device provisioning records. Compare device join and compliance state with actual access-policy outcomes; a newly registered device is not inherently malicious.

**Protection:** Restrict unnecessary enrollment, require appropriate authentication assurance and investigate unapproved device changes through established incident response.

- [MITRE ATT&CK T1098.005](https://attack.mitre.org/techniques/T1098/005/)
- [MITRE detection strategy](https://attack.mitre.org/detectionstrategies/DET0036/)
- [Entra device concepts](https://learn.microsoft.com/en-us/entra/identity/devices/overview)

**Topic references**

- [Identity and device access configurations](https://learn.microsoft.com/en-gb/security/zero-trust/zero-trust-identity-device-access-policies-overview)
- [External identity Conditional Access](https://learn.microsoft.com/en-us/entra/external-id/authentication-conditional-access)

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/devices/overview) · [Academy guide](../cheatsheets/ENTRA-POLICY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)

### Emergency access governance

**Emergency access without shared dependencies**

Emergency access accounts are a distinct recovery safeguard for tenant administration when ordinary identity infrastructure is unavailable. Microsoft recommends monitoring their sign-ins. An organization must protect these accounts without making recovery depend on the same unavailable services or administrative workflow. Confirm ownership, monitoring, independently protected authentication and a documented authorized test.

**Concept diagram:** Recovery owner → Independent authentication → Tenant administration

**Worked example:** Fictional evidence: an emergency account depends on the same federation system as ordinary privileged accounts. Review the recovery design and test access using approved procedures. Record alerts and owner acknowledgement without recording sensitive recovery credentials.

**Knowledge check:** Why should emergency access activity be monitored even if the account is excluded from some ordinary policy?

**Answer:** The account is highly privileged, so every use needs accountable review and context.

**How it works:** Cloud-only emergency access accounts are intended to preserve tenant recovery access during normal authentication outages. They require separate monitoring and testing.

**Risk:** Unmonitored emergency access or shared dependencies can undermine recovery assurance.

**Evidence:** Approved emergency identities, protected authentication, monitoring, owner and dated authorized access test.

**Detection:** Investigate every emergency account sign-in against its documented purpose and response plan.

**Hardening and validation:** Maintain independent emergency access and periodically validate it through controlled procedures.

**Learning exercise:** Review a fictional recovery design that depends entirely on an unavailable federation service.

**Topic references**

- [Emergency access design](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Privileged account monitoring](https://learn.microsoft.com/en-us/entra/architecture/security-operations-privileged-accounts)

Related study: [CS-024](../case-studies/REAL-WORLD-INDEX.md).

[Primary reference](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) · [Academy guide](../cheatsheets/HYBRID-RECOVERY.md)

Further reading: [Entra security architecture](https://learn.microsoft.com/en-us/entra/architecture/secure-best-practices) · [Entra identity governance](https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance)
