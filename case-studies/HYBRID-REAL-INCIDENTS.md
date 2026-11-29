# Hybrid real-world incident studies

8 documented incidents or campaigns. Source summaries are paraphrased from public reporting (some based on indexed excerpts); recommendations and exercises are original defensive analysis, not historical facts. No lab replay is required.

- CS-020: Solorigate — SolarWinds identity exposure
- CS-021: FoggyWeb — AD FS backdoor
- CS-022: MagicWeb — compromised federation service
- CS-023: Storm-0501 — hybrid ransomware
- CS-024: Storm-0501 — cloud ransomware evolution
- CS-025: Octo Tempest — cross-environment extortion
- CS-026: Octo Tempest — later cross-industry activity
- CS-053: Peach Sandstorm — identity espionage

## CS-020 — Solorigate — SolarWinds identity exposure

**Hybrid | Campaign | Report year 2020**

### What was reported
Microsoft described identity and federation risks in the SolarWinds compromise response. Affected organizations did not all experience the same identity outcomes.

### Core technical concept: Federation and software supply-chain trust
Federated identity bridges on-premises and cloud trust; signing systems merit high-assurance administration.

### Defensive investigation (proposed, not a claim about actual collected logs)
Software integrity, AD FS events, cloud sign-ins and provider advisories. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Investigate affected hosts and federation trust, protect identity administration, and coordinate provider-guided recovery. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how federation and software supply-chain trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2020/12/28/using-microsoft-365-defender-to-coordinate-protection-against-solorigate/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-021 — FoggyWeb — AD FS backdoor

**Hybrid | Campaign | Report year 2021**

### What was reported
Microsoft identified post-compromise malware targeting AD FS, with sensitive federation configuration and certificate exposure.

### Core technical concept: Federation key custody
A federation service asserts identity to relying parties. Its configuration and signing material require protection comparable to other critical identity infrastructure.

### Defensive investigation (proposed, not a claim about actual collected logs)
AD FS host integrity, certificate lifecycle and authentication audit. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Isolate affected federation infrastructure, assess trust and key exposure, and execute supported recovery with owners. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how federation key custody changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2021/09/27/foggyweb-targeted-nobelium-malware-leads-to-persistent-backdoor/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-022 — MagicWeb — compromised federation service

**Hybrid | Incident | Report year 2022**

### What was reported
Microsoft reported a post-compromise AD FS backdoor that undermined authentication integrity.

### Core technical concept: Federation service integrity
Relying parties depend on federation assertions; compromised identity infrastructure can invalidate downstream assurance.

### Defensive investigation (proposed, not a claim about actual collected logs)
AD FS service integrity, configuration changes and abnormal authentication. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Treat the identity provider as compromised, rebuild or migrate through approved procedures, and verify downstream trust. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how federation service integrity changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2022/08/24/magicweb-nobeliums-post-compromise-trick-to-authenticate-as-anyone/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-023 — Storm-0501 — hybrid ransomware

**Hybrid | Campaign | Report year 2024**

### What was reported
Microsoft observed ransomware activity spanning AD and Entra environments, with unauthorized access and data theft.

### Core technical concept: Synchronization and privilege boundaries
Hybrid identity bridges environments; separate administration and recovery scope must account for dependencies.

### Defensive investigation (proposed, not a claim about actual collected logs)
Sync server inventory, directory audit, role changes, cloud data access. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Protect sync infrastructure, separate cloud-only privileged identities, investigate both directories and validate backups. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how synchronization and privilege boundaries changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2024/09/26/storm-0501-ransomware-attacks-expanding-to-hybrid-cloud-environments/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-024 — Storm-0501 — cloud ransomware evolution

**Hybrid | Incident | Report year 2025**

### What was reported
Microsoft described a later incident involving domain administrative compromise and cloud ransomware impact.

### Core technical concept: Cloud control-plane resilience
Cloud administrative privileges may affect data, identity and recovery resources; separate cloud recovery authority matters.

### Defensive investigation (proposed, not a claim about actual collected logs)
Cloud role and federation audit, resource activity, backup changes. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Protect recovery resources with independent privileges, investigate tenant and domain changes, and rehearse cloud restore. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how cloud control-plane resilience changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2025/08/27/storm-0501s-evolving-techniques-lead-to-cloud-based-ransomware/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-025 — Octo Tempest — cross-environment extortion

**Hybrid | Campaign | Report year 2023**

### What was reported
Microsoft documented broad social engineering, federation abuse and extortion across identity environments.

### Core technical concept: Help desk assurance and federation governance
Identity recovery is a privileged business process; federation configuration is a critical trust decision.

### Defensive investigation (proposed, not a claim about actual collected logs)
Help desk tickets, auth changes, federation audit and privileged access logs. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Require independent verification for resets, protect federation administration and use time-bound privileges. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how help desk assurance and federation governance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/10/25/octo-tempest-crosses-boundaries-to-facilitate-extortion-encryption-and-destruction/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-026 — Octo Tempest — later cross-industry activity

**Hybrid | Campaign | Report year 2025**

### What was reported
Microsoft reported later activity involving both on-premises accounts and cloud identity access; its report is a campaign overview, not a single named victim.

### Core technical concept: Cross-plane monitoring
Directory and cloud monitoring must share context because a compromise can affect both.

### Defensive investigation (proposed, not a claim about actual collected logs)
AD account events, Entra audit and sign-in logs, endpoint alerts. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Define a joint incident response plan, validate sensor coverage and contain related identities across both environments. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how cross-plane monitoring changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2025/07/16/protecting-customers-from-octo-tempest-attacks-across-multiple-industries/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-053 — Peach Sandstorm — identity espionage

**Hybrid | Campaign | Report year 2023**

### What was reported
Microsoft reported password-spray activity and Entra reconnaissance in a subset of successful compromises. It also reported a separate federation-related compromise within the campaign; outcomes varied among victims.

### Core technical concept: Cloud account assurance and federation integrity
A tenant account has a distinct privilege and resource scope, and federation is a separate source of authentication trust. A successful account compromise does not necessarily imply that the federation provider was compromised.

### Defensive investigation (proposed)
Entra sign-in results, risk detections, privileged role and application audits, federation service integrity and Azure resource audit. Establish scope, correlate timestamps and preserve evidence privately. Unknown evidence is not a pass.

### Containment, hardening and retest (proposed)
Enforce phishing-resistant authentication, remove obsolete accounts and privileges, monitor federation and cloud administrative changes, and investigate the scope of each confirmed compromise independently. Record control owner, expected result and actual retest evidence.

### Classroom exercise
Create a synthetic evidence matrix with a confirmed observation, a plausible inference and an unknown. Explain why the distinction affects incident response and identify a measurable recovery test.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/09/14/peach-sandstorm-password-spray-campaigns-enable-intelligence-collection-at-high-value-targets/). Report year refers to publication; full forensic records are not public.
