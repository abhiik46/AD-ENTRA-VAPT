# Entra real-world incident studies

19 documented incidents or campaigns. Source summaries are paraphrased from public reporting (some based on indexed excerpts); recommendations and exercises are original defensive analysis, not historical facts. No lab replay is required.

- CS-001: Storm-0558 — Exchange Online
- CS-002: Midnight Blizzard — Microsoft corporate email
- CS-003: Midnight Blizzard — Teams social engineering
- CS-004: Storm-2372 — device authorization phishing
- CS-005: CaptiveCrunch — traveler identity targeting
- CS-006: Storm-2949 — cloud-wide compromise
- CS-007: OAuth redirection misuse
- CS-008: Passkey-themed identity phishing
- CS-009: Tycoon2FA phishing service
- CS-010: Storm-2657 — US university payroll fraud
- CS-011: Storm-2755 — Canadian payroll fraud
- CS-012: Code-of-conduct phishing
- CS-013: AI-enabled device-code phishing
- CS-014: SharePoint-linked energy sector BEC
- CS-015: Financial services AiTM and BEC
- CS-016: Microsoft 365 cookie theft and financial fraud
- CS-017: Unauthorized device registration
- CS-018: Malicious OAuth applications and spam
- CS-019: Financially motivated OAuth application misuse

## CS-001 — Storm-0558 — Exchange Online

**Entra | Incident | Report year 2023**

### What was reported
A Microsoft consumer signing key was implicated in unauthorized access to enterprise email. Microsoft invalidated affected keys.

### Core technical concept: Token signing trust
A resource must validate the issuer, intended audience and signing-key scope; a valid signature alone is insufficient.

### Defensive investigation (proposed, not a claim about actual collected logs)
Mailbox access audit, identity-provider notices and resource-side token validation evidence. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Coordinate with the provider on key invalidation, preserve mailbox audit, and determine affected users and data. Verify that obsolete trust is rejected. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how token signing trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-002 — Midnight Blizzard — Microsoft corporate email

**Entra | Incident | Report year 2024**

### What was reported
Microsoft disclosed compromise of a legacy test account without MFA and unauthorized corporate mailbox access involving application permissions.

### Core technical concept: Legacy tenants and application privilege
Application authorization can survive a user account reset; test environments can retain sensitive trust.

### Defensive investigation (proposed, not a claim about actual collected logs)
Entra sign-ins, app consent and credential changes, Exchange mailbox access. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Inventory legacy tenants and app-only privileges, revoke unauthorized grants and credentials, verify mailbox scope and enforce strong authentication. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how legacy tenants and application privilege changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-003 — Midnight Blizzard — Teams social engineering

**Entra | Campaign | Report year 2023**

### What was reported
Microsoft documented targeted Teams-based identity phishing against external organizations.

### Core technical concept: Authentication assurance
A legitimate collaboration platform does not establish that the sender is authorized to request authentication.

### Defensive investigation (proposed, not a claim about actual collected logs)
External chat reports, risky sign-ins, authentication events. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict unnecessary external communications, use phishing-resistant MFA, and verify help requests through a known channel. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how authentication assurance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/08/02/midnight-blizzard-conducts-targeted-social-engineering-over-microsoft-teams/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-004 — Storm-2372 — device authorization phishing

**Entra | Campaign | Report year 2025**

### What was reported
Microsoft documented successful device-code phishing beginning in 2024; its 2026 update associates the cluster with Midnight Blizzard.

### Core technical concept: Device authorization
Device authorization is designed for devices with constrained input; its legitimate appearance is not proof of user intent.

### Defensive investigation (proposed, not a claim about actual collected logs)
Sign-in authentication protocol, device registration audit, mailbox activity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict device-code flow where unnecessary, verify device enrollment policy, revoke affected sessions and check registered devices. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how device authorization changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-005 — CaptiveCrunch — traveler identity targeting

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft linked Storm-2945 to hospitality-network manipulation and identity phishing affecting travelers.

### Core technical concept: Network trust versus identity trust
A public network or portal can present untrusted content; identity assurance should not depend on network appearance.

### Defensive investigation (proposed, not a claim about actual collected logs)
Traveler reports, endpoint alerts, Entra sign-ins and device activity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Provide trusted travel access, phishing-resistant authentication and managed endpoint controls. Investigate unusual travel-related sign-ins without assuming compromise. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how network trust versus identity trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/07/31/captivecrunch-midnight-blizzard-targets-travelers-worldwide-for-malware-delivery-and-credential-theft/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-006 — Storm-2949 — cloud-wide compromise

**Entra | Incident | Report year 2026**

### What was reported
Microsoft described a cloud and endpoint compromise, with likely social engineering and observed directory discovery and attempted application persistence.

### Core technical concept: Identity recovery and service principal governance
Password recovery and application identity changes are sensitive security events; user and application access have different lifecycles.

### Defensive investigation (proposed, not a claim about actual collected logs)
SSPR audit, authentication method changes, app credential and directory audit. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review recovery assurance, privileged app changes and cloud resource access; contain both compromised users and non-human identities. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how identity recovery and service principal governance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/05/18/storm-2949-turned-compromised-identity-into-cloud-wide-breach/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-007 — OAuth redirection misuse

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft reported phishing campaigns exploiting legitimate OAuth redirection behavior; the described failed authorization did not itself deliver a user token.

### Core technical concept: OAuth redirect trust
A legitimate identity-provider URL does not vouch for a downstream destination. Authorization failure is not proof of token theft.

### Defensive investigation (proposed, not a claim about actual collected logs)
Email URL investigations, web proxy events, app records and sign-in error context. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review suspicious applications, strengthen web and email protection, and distinguish redirect exposure from confirmed account compromise. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how oauth redirect trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/03/02/oauth-redirection-abuse-enables-phishing-malware-delivery/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-008 — Passkey-themed identity phishing

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft reported phishing themed around identity enrollment and passkeys, with subsequent cloud access.

### Core technical concept: Authentication method lifecycle
Passkey branding is not the same as actual phishing-resistant authentication; enrollment itself needs assurance.

### Defensive investigation (proposed, not a claim about actual collected logs)
User reports, sign-in and authentication method audit, cloud resource activity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Protect enrollment with strong authentication, validate new methods with users and remove unauthorized methods under incident procedure. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how authentication method lifecycle changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-009 — Tycoon2FA phishing service

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft described a phishing service used for account compromise against cloud services including Microsoft 365.

### Core technical concept: Session integrity
A successful MFA prompt does not guarantee the resulting session remains under the user's control.

### Defensive investigation (proposed, not a claim about actual collected logs)
Risky sign-ins, session context, email and endpoint alerts. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Enforce phishing-resistant authentication, protect managed devices and investigate suspicious sessions; revoke sessions and assess application activity. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how session integrity changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/03/04/inside-tycoon2fa-how-a-leading-aitm-phishing-kit-operated-at-scale/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-010 — Storm-2657 — US university payroll fraud

**Entra | Campaign | Report year 2025**

### What was reported
Microsoft observed employee account compromises involving Exchange Online and unauthorized payroll profile changes.

### Core technical concept: SSO and business transaction integrity
A valid SSO session can authorize actions in downstream HR systems; payroll changes need independent verification.

### Defensive investigation (proposed, not a claim about actual collected logs)
Sign-ins, mailbox audit, HR profile changes and payment approvals. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Require independent confirmation for bank detail changes, review mailbox rules and coordinate identity containment with payroll. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how sso and business transaction integrity changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2025/10/09/investigating-targeted-payroll-pirate-attacks-affecting-us-universities/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-011 — Storm-2755 — Canadian payroll fraud

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft documented a separate payroll-focused campaign targeting Canadian employees and discussed authenticated session misuse.

### Core technical concept: Session assurance in financial workflows
Authentication and business authorization are separate controls; sensitive HR changes should not depend on a single session alone.

### Defensive investigation (proposed, not a claim about actual collected logs)
Identity logs, HR transaction audit and employee notifications. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Use phishing-resistant authentication and independently confirm sensitive payment changes. Assess unauthorized activity across identity and HR services. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how session assurance in financial workflows changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/04/09/investigating-storm-2755-payroll-pirate-attacks-targeting-canadian-employees/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-012 — Code-of-conduct phishing

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft observed a broad credential phishing campaign impersonating organizational compliance communications.

### Core technical concept: Email trust and session security
Authenticated email delivery does not prove that a message is an authorized internal directive.

### Defensive investigation (proposed, not a claim about actual collected logs)
Email trace, user reports, identity risk and session evidence. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Provide a known internal compliance portal, strengthen email protection and deploy phishing-resistant authentication. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how email trust and session security changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/05/04/breaking-the-code-multi-stage-code-of-conduct-phishing-campaign-leads-to-aitm-token-compromise/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-013 — AI-enabled device-code phishing

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft reported a broad device authorization phishing campaign involving compromised organizational accounts and mailbox activity.

### Core technical concept: OAuth device flow governance
Device authorization is a distinct protocol, so ordinary browser policy coverage must not be assumed to cover all flows.

### Defensive investigation (proposed, not a claim about actual collected logs)
Sign-in protocol, mailbox rule audit and device records. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review permitted authentication flows and session revocation coverage; validate changes with legitimate device-dependent applications. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how oauth device flow governance changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-014 — SharePoint-linked energy sector BEC

**Entra | Campaign | Report year 2026**

### What was reported
Microsoft observed compromised user accounts in an energy-sector phishing and business email compromise campaign.

### Core technical concept: Collaboration trust
A shared document or familiar SaaS domain can still be used in malicious communications; content trust and account trust differ.

### Defensive investigation (proposed, not a claim about actual collected logs)
SharePoint sharing audit, sign-ins, mailbox actions and reports. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review external sharing, strengthen phishing defenses, and coordinate containment of affected collaboration accounts. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how collaboration trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2026/01/21/multistage-aitm-phishing-bec-campaign-abusing-sharepoint/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-015 — Financial services AiTM and BEC

**Entra | Campaign | Report year 2023**

### What was reported
Microsoft reported banking and financial services account compromises and subsequent fraudulent email activity involving a trusted vendor.

### Core technical concept: Supplier identity and session trust
A previously legitimate sender may become compromised; business email trust needs continuous verification.

### Defensive investigation (proposed, not a claim about actual collected logs)
Vendor reports, mailbox access, sign-ins, suspicious forwarding rules. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Verify high-risk transactions out of band; contain compromised accounts and investigate downstream recipients. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how supplier identity and session trust changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/06/08/detecting-and-mitigating-a-multi-stage-aitm-phishing-and-bec-campaign/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-016 — Microsoft 365 cookie theft and financial fraud

**Entra | Campaign | Report year 2022**

### What was reported
Microsoft documented a phishing campaign linked to session theft and business email compromise.

### Core technical concept: Bearer sessions
A session credential represents an authenticated state; it must be protected separately from passwords.

### Defensive investigation (proposed, not a claim about actual collected logs)
Session anomalies, mailbox audit and payment communications. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Use phishing-resistant MFA, review managed-device and session controls, revoke sessions and examine mailbox changes. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how bearer sessions changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-017 — Unauthorized device registration

**Entra | Campaign | Report year 2022**

### What was reported
Microsoft documented a phishing campaign that included suspicious device registration and mailbox compromise.

### Core technical concept: Device identity lifecycle
Registration creates a directory relationship; registration is not necessarily device compliance or proof of trustworthy ownership.

### Defensive investigation (proposed, not a claim about actual collected logs)
Device audit, ownership and join state, sign-in and mailbox events. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Restrict enrollment, require strong authentication for registration and independently review newly registered devices. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how device identity lifecycle changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2022/01/26/evolved-phishing-device-registration-trick-adds-to-phishers-toolbox-for-victims-without-mfa/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-018 — Malicious OAuth applications and spam

**Entra | Campaign | Report year 2022**

### What was reported
Microsoft reported malicious application activity associated with cloud email abuse and spam.

### Core technical concept: Application consent
Applications may retain authorized access independently of the interactive session that granted permission.

### Defensive investigation (proposed, not a claim about actual collected logs)
Consent audit, service principal sign-ins, mail sending activity. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Review consent policy, remove unauthorized grants and applications, and check mail flow and user impact. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how application consent changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2022/09/22/malicious-OAuth-applications-used-to-compromise-email-servers-and-spread-spam/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.

---

## CS-019 — Financially motivated OAuth application misuse

**Entra | Campaign | Report year 2023**

### What was reported
Microsoft documented financially motivated cloud account compromises involving malicious OAuth applications.

### Core technical concept: Non-human identity authorization
App-only permissions, delegated permissions and application ownership are different risk surfaces.

### Defensive investigation (proposed, not a claim about actual collected logs)
App creation and permission audit, workload sign-ins, application resource usage. Establish the affected scope, normalize timestamps and compare activity against known authorized changes. Preserve evidence privately; unavailable evidence remains unknown.

### Containment, hardening and retest (proposed)
Require app ownership and business justification, restrict consent, and remove unauthorized credentials and grants. Document control owner, approval, expected result and actual retest evidence.

### Classroom exercise
Using fictional records, distinguish the reported fact from the technical interpretation. Explain how non-human identity authorization changes the risk and name the evidence needed before declaring recovery complete. Do not replay the intrusion.

### Source and limitations
[Original report](https://www.microsoft.com/en-us/security/blog/2023/12/12/threat-actors-misuse-oauth-applications-to-automate-financially-driven-attacks/). Public reporting is selective; the named victim, exact configuration and complete impact may not be disclosed. Report year is publication year, not necessarily occurrence year.
