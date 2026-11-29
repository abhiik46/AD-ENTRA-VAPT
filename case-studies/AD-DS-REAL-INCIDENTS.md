# AD DS real-world incident studies

27 documented incidents or campaigns. Source summaries are paraphrased from public reporting (some based on indexed excerpts); recommendations and exercises are original defensive analysis, not historical facts. No lab replay is required.

- CS-027: Help desk impersonation and AD CS — case 1
- CS-028: Help desk impersonation and AD CS — case 2
- CS-029: Educational institution — GPO ransomware disruption
- CS-030: Lynx ransomware — privileged account changes
- CS-031: Emotet and Quantum ransomware
- CS-032: IcedID and Dagon Locker
- CS-033: IcedID and ALPHV ransomware
- CS-034: NetSupport intrusion — domain compromise
- CS-035: Bazar and Anchor — interrupted intrusion
- CS-036: BazarCall and Conti
- CS-037: Zerologon — domain administrator compromise
- CS-038: Fake Zoom and BlackSuit
- CS-039: Confluence and LockBit
- CS-040: HTML smuggling and Nokoyawa
- CS-041: RansomHub — exposed remote access
- CS-042: LockBit — identity host compromise
- CS-043: Multi-gang-linked intrusion — replication abuse
- CS-044: Bumblebee and Akira — root and child domains
- CS-045: Confluence and ELPACO-team ransomware
- CS-046: Ryuk — Zerologon-related domain compromise
- CS-047: Bazar — no confirmed Ryuk deployment
- CS-048: Snatch ransomware — remote administrative access
- CS-049: Exchange vulnerability and domain ransomware
- CS-050: IcedID macro and Nokoyawa
- CS-051: Remote access port change — ransomware
- CS-052: AvosLocker — campaign C0018
- CS-054: IcedID and REvil — domain-wide ransomware

## CS-027 — Help desk impersonation and AD CS — case 1

**AD DS | Incident | Report year 2026**

### What was reported
Microsoft described two certificate-related intrusions; in the first, a privileged identity outside automated containment remained usable and data theft followed.

### Core technical concept: Certificate assurance and containment scope
Certificate-based authentication and privileged identity exclusions need explicit governance; containment coverage is not universal.

### Defensive investigation (proposed, not a claim about actual collected logs)
CA issuance audit, privileged identity inventory, help desk and containment records. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review template and endpoint posture, remove unnecessary containment exclusions, and validate coverage with synthetic evidence. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how certificate assurance and containment scope changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/10/30/help-desk-impersonation-ad-cs-abuse-investigating-esc1-esc8-intrusion-paths/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-028 — Help desk impersonation and AD CS — case 2

**AD DS | Incident | Report year 2026**

### What was reported
The same Microsoft disclosure identifies a separate intrusion involving AD CS and contrasts response outcomes. The indexed excerpt does not establish the exact second outcome.

### Core technical concept: PKI incident response
A CA and its associated identity services need coordinated incident ownership; certificate issuance and actual authentication are distinct evidence.

### Defensive investigation (proposed, not a claim about actual collected logs)
CA logs, identity alerts, endpoint telemetry and response timestamps. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review certificate policy, protect enrollment services, and rehearse coordinated isolation. Consult the complete report before assigning a specific outcome. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how pki incident response changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/10/30/help-desk-impersonation-ad-cs-abuse-investigating-esc1-esc8-intrusion-paths/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-029 — Educational institution — GPO ransomware disruption

**AD DS | Incident | Report year 2026**

### What was reported
Microsoft reported disruption of a ransomware incident involving Group Policy before ransomware deployment.

### Core technical concept: Group Policy integrity
GPOs distribute centrally managed configuration; unauthorized changes can affect many systems.

### Defensive investigation (proposed, not a claim about actual collected logs)
GPO change audit, directory events and endpoint protection alerts. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict GPO editing and linkage, baseline policy changes, and verify alerts and approved change tickets. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how group policy integrity changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/03/23/case-study-predictive-shielding-defender-stopped-gpo-based-ransomware-before-started/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-030 — Lynx ransomware — privileged account changes

**AD DS | Incident | Report year 2025**

### What was reported
The DFIR Report documented domain administrative access, suspicious accounts and ransomware affecting backup infrastructure.

### Core technical concept: Privileged group governance
Directory group membership grants effective access, and backup systems must not share unrestricted administrative exposure.

### Defensive investigation (proposed, not a claim about actual collected logs)
Account creation, group membership audit, backup administration logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Investigate new privileged accounts, isolate backup administration, rotate compromised credentials and test clean restore. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how privileged group governance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/12/17/cats-got-your-files-lynx-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-031 — Emotet and Quantum ransomware

**AD DS | Incident | Report year 2022**

### What was reported
The DFIR Report documented directory discovery on a DC and domain-wide ransomware after an Emotet intrusion.

### Core technical concept: Directory visibility and administrative separation
A domain controller is a central identity dependency; unusual activity there warrants escalation even before business impact.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC endpoint telemetry, directory audit and backup recovery logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict administrative sessions, validate endpoint and DC monitoring, and rehearse domain recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how directory visibility and administrative separation changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2022/11/28/emotet-strikes-again-lnk-file-leads-to-domain-wide-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-032 — IcedID and Dagon Locker

**AD DS | Incident | Report year 2024**

### What was reported
An August 2023 intrusion documented in 2024 involved domain-controller activity and Dagon Locker ransomware.

### Core technical concept: Critical identity host protection
DC integrity is central to domain trust; ordinary endpoint security coverage is not enough to establish that directory integrity survives an incident.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC process telemetry, authentication logs, backup integrity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Escalate suspected DC compromise, preserve evidence, separate privileged access and validate supported forest recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how critical identity host protection changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2024/04/29/from-icedid-to-dagon-locker-ransomware-in-29-days/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-033 — IcedID and ALPHV ransomware

**AD DS | Incident | Report year 2024**

### What was reported
The October 2023 incident included domain-controller discovery and ransomware across domain-joined Windows systems.

### Core technical concept: Administrative remote access governance
Legitimate remote support technology needs explicit authorization and monitoring on identity infrastructure.

### Defensive investigation (proposed, not a claim about actual collected logs)
Remote access inventory, DC logon and endpoint events. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Allow only approved management tooling, investigate unexpected DC access and verify endpoint and backup recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how administrative remote access governance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2024/06/10/icedid-brings-screenconnect-and-csharp-streamer-to-alphv-ransomware-deployment/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-034 — NetSupport intrusion — domain compromise

**AD DS | Incident | Report year 2023**

### What was reported
The report documented a January 2023 intrusion involving remote access malware, DC activity and access to security logs.

### Core technical concept: Identity telemetry protection
Security logs are sensitive evidence; audit access and centralized retention reduce dependence on a compromised host.

### Defensive investigation (proposed, not a claim about actual collected logs)
Remote access inventory, DC security log access, central log continuity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict management tooling, protect forwarded logs and establish domain incident escalation criteria. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how identity telemetry protection changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2023/10/30/netsupport-intrusion-results-in-domain-compromise/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-035 — Bazar and Anchor — interrupted intrusion

**AD DS | Incident | Report year 2021**

### What was reported
The DFIR Report observed credential compromise and domain-controller activity; ransomware was assessed as a likely objective, not an observed outcome.

### Core technical concept: Early domain compromise detection
The absence of ransomware does not prove directory integrity; credential exposure can require incident response independently.

### Defensive investigation (proposed, not a claim about actual collected logs)
Privileged authentication, DC endpoint and credential-access alerts. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Preserve evidence, determine credential scope and contain affected accounts; document that ransomware was not confirmed. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how early domain compromise detection changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2021/03/08/bazar-drops-the-anchor/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-036 — BazarCall and Conti

**AD DS | Incident | Report year 2021**

### What was reported
The report documented access to sensitive AD directory data and domain-wide Conti ransomware.

### Core technical concept: Directory database protection
AD database exposure can affect many account credentials, so a simple endpoint rebuild may not be sufficient.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC integrity, sensitive file access alerts, replication audit and recovery evidence. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Use supported forest recovery and credential remediation planning; protect identity backups and independently verify recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how directory database protection changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2021/08/01/bazarcall-to-conti-ransomware-via-trickbot-and-cobalt-strike/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-037 — Zerologon — domain administrator compromise

**AD DS | Incident | Report year 2021**

### What was reported
The DFIR Report documented exploitation of Zerologon and domain administrative compromise.

### Core technical concept: Netlogon protocol assurance
DC security updates are critical; historical vulnerability exposure must be distinguished from current patched configuration.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC update inventory, Netlogon logs and privileged account changes. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Verify supported updates and secure Netlogon policy, investigate domain integrity and validate remediation. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how netlogon protocol assurance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2021/11/01/from-zero-to-domain-admin/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-038 — Fake Zoom and BlackSuit

**AD DS | Incident | Report year 2025**

### What was reported
A May 2024 intrusion began with a fake software download and involved a domain controller during ransomware activity.

### Core technical concept: Software provenance and identity tiering
Endpoint software provenance and DC administrative separation are complementary safeguards.

### Defensive investigation (proposed, not a claim about actual collected logs)
Software inventory, endpoint alerts, DC authentication and process logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Enforce approved software sources, investigate DC exposure and validate protected administration and recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how software provenance and identity tiering changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/03/31/fake-zoom-ends-in-blacksuit-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-039 — Confluence and LockBit

**AD DS | Incident | Report year 2025**

### What was reported
The report connected an exposed Confluence server compromise with domain administrator access and ransomware.

### Core technical concept: Application-to-directory boundary
Internet-facing applications should not inherit unnecessary directory privilege or administrative reach.

### Defensive investigation (proposed, not a claim about actual collected logs)
Vulnerability inventory, service identity privileges, DC logon records. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Patch exposed applications, isolate service identities and review privileged access from application networks. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how application-to-directory boundary changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/02/24/confluence-exploit-leads-to-lockbit-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-040 — HTML smuggling and Nokoyawa

**AD DS | Incident | Report year 2023**

### What was reported
The DFIR Report described a late-2022 intrusion culminating in domain-wide ransomware including DC impact.

### Core technical concept: Endpoint-to-identity separation
Malicious content on an endpoint should not be able to undermine critical identity administration.

### Defensive investigation (proposed, not a claim about actual collected logs)
Email and endpoint detections, DC event logs and backup audit. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Strengthen content handling, protect administrative credentials and verify isolated backups. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how endpoint-to-identity separation changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2023/08/28/html-smuggling-leads-to-domain-wide-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-041 — RansomHub — exposed remote access

**AD DS | Incident | Report year 2025**

### What was reported
The report documented a November 2024 password-spray intrusion involving multiple DCs and ransomware.

### Core technical concept: Remote access authentication
Changing ports is not an authentication or authorization control; remote access requires strong assurance and restricted reach.

### Defensive investigation (proposed, not a claim about actual collected logs)
Remote access failure/success logs, privileged DC sessions and backup events. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Remove direct exposure, enforce strong authentication and validate segmentation and account protection. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how remote access authentication changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/06/30/hide-your-rdp-password-spray-leads-to-ransomhub-deployment/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-042 — LockBit — identity host compromise

**AD DS | Incident | Report year 2025**

### What was reported
The DFIR Report documented malicious activity on a domain controller and subsequent ransomware in a 2024 intrusion.

### Core technical concept: DC network and endpoint monitoring
Unexpected outbound traffic from critical identity systems can be a significant security signal.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC network telemetry, endpoint alerts, policy change logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict outbound access, investigate unauthorized services and verify protection settings through approved baselines. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how dc network and endpoint monitoring changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/01/27/cobalt-strike-and-a-pair-of-socks-lead-to-lockbit-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-043 — Multi-gang-linked intrusion — replication abuse

**AD DS | Incident | Report year 2025**

### What was reported
The DFIR Report described directory replication abuse and connections to several ransomware groups; links are not definitive attribution of every action.

### Core technical concept: Directory replication authorization
Replication rights are highly sensitive because they govern access to directory data.

### Defensive investigation (proposed, not a claim about actual collected logs)
Replication audit, approved replication principals and DC endpoint telemetry. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review replication rights and investigate anomalous activity with identity responders; avoid unsupported actor attribution. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how directory replication authorization changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/09/08/blurring-the-lines-intrusion-shows-connection-with-three-major-ransomware-gangs/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-044 — Bumblebee and Akira — root and child domains

**AD DS | Incident | Report year 2025**

### What was reported
The report described ransomware affecting root and child domains, with activity on a child domain controller.

### Core technical concept: Forest-level risk
A child domain is not an independent security boundary from the forest; recovery scope must account for shared trust.

### Defensive investigation (proposed, not a claim about actual collected logs)
Forest inventory, cross-domain identity audit and recovery records. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review forest-wide exposure, separate administrative workflows and test coordinated recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how forest-level risk changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/08/05/from-bing-search-to-ransomware-bumblebee-and-adaptixc2-deliver-akira-2/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-045 — Confluence and ELPACO-team ransomware

**AD DS | Incident | Report year 2025**

### What was reported
The June 2024 intrusion involved an unpatched Confluence server, domain-controller activity and limited ransomware impact.

### Core technical concept: Service identity and network separation
Application server compromise can affect directory services even when final impact is limited.

### Defensive investigation (proposed, not a claim about actual collected logs)
Application patch status, service access review and DC logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Patch the application, restrict administrative reach and assess the DC independently of encryption scope. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how service identity and network separation changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2025/05/19/another-confluence-bites-the-dust-falling-to-elpaco-team-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-046 — Ryuk — Zerologon-related domain compromise

**AD DS | Incident | Report year 2020**

### What was reported
The DFIR Report documented a Ryuk incident involving Zerologon and domain-controller and backup-system impact.

### Core technical concept: Patch and recovery assurance
A DC protocol weakness can threaten domain trust; recovery assets need independent protection.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC patch evidence, identity alerts and backup integrity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Validate DC updates, review domain integrity and restore from protected, tested backups. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how patch and recovery assurance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2020/10/18/ryuk-in-5-hours/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-047 — Bazar — no confirmed Ryuk deployment

**AD DS | Incident | Report year 2021**

### What was reported
The report observed directory discovery on a DC and assessed possible ransomware intent without observing the final deployment.

### Core technical concept: Evidence confidence
Observed directory activity, inferred objective and actual impact are separate factual categories.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC discovery telemetry, privileged authentication and endpoint findings. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Escalate unauthorized DC activity; investigate access and preserve evidence without asserting ransomware occurred. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how evidence confidence changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2021/01/31/bazar-no-ryuk/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-048 — Snatch ransomware — remote administrative access

**AD DS | Incident | Report year 2020**

### What was reported
The report documented compromise of a domain administrator account and encryption of domain-joined systems.

### Core technical concept: Privileged remote authentication
Domain administrators require dedicated, tightly controlled access rather than ordinary remote logon exposure.

### Defensive investigation (proposed, not a claim about actual collected logs)
Remote access logs, admin logon records and endpoint activity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict privileged remote logon, use strong authentication, and validate account and domain recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how privileged remote authentication changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2020/06/21/snatch-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-049 — Exchange vulnerability and domain ransomware

**AD DS | Incident | Report year 2021**

### What was reported
The report documented an Exchange exploitation incident with domain-wide ransomware and DC involvement.

### Core technical concept: Messaging infrastructure trust
Exchange is an important enterprise service with directory dependencies; patching and service privilege both matter.

### Defensive investigation (proposed, not a claim about actual collected logs)
Exchange update evidence, service account review, domain events. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Patch affected Exchange versions, review directory privileges and coordinate messaging and domain recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how messaging infrastructure trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2021/11/15/exchange-exploit-leads-to-domain-wide-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-050 — IcedID macro and Nokoyawa

**AD DS | Incident | Report year 2023**

### What was reported
A separate October 2022 intrusion involved IcedID, domain-controller activity and ransomware across domain-joined hosts.

### Core technical concept: Office content and identity boundary
Document controls reduce endpoint entry risk; privileged credential separation reduces identity impact.

### Defensive investigation (proposed, not a claim about actual collected logs)
Office policy, endpoint alerts, DC logon and recovery evidence. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict untrusted macros, review privileged sessions and validate restoration of identity and endpoints. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how office content and identity boundary changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2023/05/22/icedid-macro-ends-in-nokoyawa-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-051 — Remote access port change — ransomware

**AD DS | Incident | Report year 2020**

### What was reported
The DFIR Report documented ransomware affecting two machines including a DC despite an RDP port change.

### Core technical concept: Security control effectiveness
A nondefault port is not a security boundary. Authentication, access restriction and logging establish meaningful controls.

### Defensive investigation (proposed, not a claim about actual collected logs)
External service inventory, remote logon audit and DC alerts. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Remove unnecessary exposure, implement controlled remote access and independently test the boundary. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how security control effectiveness changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://thedfirreport.com/2020/07/13/ransomware-again-but-we-changed-the-rdp-port/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-052 — AvosLocker — campaign C0018

**AD DS | Incident | Report year 2022**

### What was reported
MITRE documents a ransomware intrusion that included domain-controller firewall interference and file encryption.

### Core technical concept: Control integrity on identity hosts
A security control can be altered after compromise, so monitoring policy state is as important as initial deployment.

### Defensive investigation (proposed, not a claim about actual collected logs)
DC firewall state and change events, endpoint telemetry and recovery evidence. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Protect security policy administration, alert on unauthorized changes and validate restoration from a trusted baseline. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how control integrity on identity hosts changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://attack.mitre.org/campaigns/C0018/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-054 — IcedID and REvil — domain-wide ransomware

**AD DS | Incident | Report year 2021**

### What was reported
The DFIR Report documented an IcedID intrusion associated with REvil ransomware and domain-controller involvement. Investigators reassessed their initial suspicion of Exchange exploitation and concluded the observed entry was IcedID.

### Core technical concept: Root-cause validation and domain recovery
A vulnerable or exposed server is not evidence that it was the entry point. Distinguish the first observed malicious activity from the initial hypothesis and preserve competing explanations until telemetry supports one.

### Defensive investigation (proposed)
Email and endpoint telemetry, Exchange activity logs, DC integrity evidence and recovery records. Establish scope, correlate timestamps and preserve evidence privately. Unknown evidence is not a pass.

### Containment, hardening and retest (proposed)
Reconstruct the source of compromise from preserved telemetry, protect privileged accounts, confirm DC integrity and validate supported recovery. Document the reason an initial hypothesis was rejected. Record control owner, expected result and actual retest evidence.

### Classroom exercise
Create a synthetic evidence matrix with a confirmed observation, a plausible inference and an unknown. Explain why the distinction affects incident response and identify a measurable recovery test.

### Source and limitations
[Original report](https://thedfirreport.com/2021/03/29/sodinokibi-aka-revil-ransomware/). Report year refers to publication; full forensic records are not public.
