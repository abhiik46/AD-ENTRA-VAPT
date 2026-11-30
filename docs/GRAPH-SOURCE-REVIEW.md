# Uploaded graph source review — 2026-11-30

## Structural audit
The supplied JSON is a taxonomy graph with 129 nodes (7 phases, 69 techniques, 49 tools, 4 CVE entries) and 226 relationships. The links consist of 6 phase sequence links, 69 category memberships, 147 tool associations and 4 CVE associations. No duplicate IDs, duplicate typed links, dangling endpoints or isolated nodes were found. All 69 technique prerequisite fields and all 129 extra fields are empty. One technique lacks a MITRE reference. These are structural counts, not independent validation of the source's claims.

## Design and content gaps addressed
| Gap | Improvement |
|---|---|
| No evidence status | Per-concept status and private browser-local notes |
| Mixed relationship meaning | Explicit architectural and control-context labels; no claim that a tool association proves an access path |
| Incomplete collection context | Asset inventory, evidence completeness and audit coverage modules |
| Credential protection | Endpoint credential protection, managed service identities, local administrator rotation, protected database and backup access |
| PKI lifecycle | CA audit, posture assessment, key custody, revocation, version-aware patch validation |
| Hybrid governance | Device identity, risk policies, phishing-resistant authentication, workload policies, consent, PIM, external collaboration, emergency access |
| Recovery and response | Forest recovery acceptance, identity-change integrity, incident scope and confidence |
| Learning portability | Standalone HTML and JSON export of personal review notes |

## Validation rules
1. A graph relationship is not a confirmed exposure.
2. Record source, scope, collection date, relevant version, owner and evidence confidence.
3. Missing evidence is unknown, not pass.
4. Validate applicable vendor guidance and update status before concluding that a CVE affects a system.
5. Audit events require the relevant audit configuration and collection; an event or missing event alone does not establish compromise.
6. Keep production data, credentials, tokens, client evidence and secrets out of the public repository and personal browser notes.

## References checked
- [Microsoft certificate security posture assessment](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)
- [Microsoft Windows event collection](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [Microsoft forest recovery planning](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-devise-a-plan)
- [Microsoft workload identity Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Microsoft risk policies](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies)
- [Microsoft Windows LAPS policy](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-policy-settings)
- [Microsoft Certighost advisory discussion](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861)

## Scope and limitations
The revised graph is an independently authored defensive learning explorer with 56 nodes and 82 conceptual relationships, rather than a copy of the uploaded 129-node graph. Original operational exploitation instructions and tool chains are not redistributed. Not every source technique or CVE claim has been independently validated. The new material is not a substitute for live assessment or a tested lab result.

[Graph Studio](ad-graph.html) · [Technical reference](AD-GRAPH.md)

## Source technique coverage crosswalk

Compared against the actual supplied 69 technique identifiers on 2026-11-30. **Direct** means a specifically named discussion or reference entry exists; **Related** means the academy provides relevant architectural or defensive context, not a dedicated technique article; **Unverified label** means the source name has not been independently resolved. These are navigation classifications, not exploit coverage or validation of the source's technical assertions. No operational attack chains were copied. The current catalog has 49 assessment resources, but is not a copy of the source's 49 tools.

Direct: 31; related: 37; unverified label: 1.

| Source identifier | Study topic | Coverage |
|---|---|---|
| `ldap_enum` · Discovery | [LDAP signing](ad-graph.html#ldap) | Related |
| `bloodhound_collect` · Discovery | [Graph evidence quality](ad-graph.html#graphquality) | Related |
| `session_recon` · Discovery | [Asset & scope inventory](ad-graph.html#inventory) | Related |
| `laps_gmsa` · Discovery | [Windows LAPS](ad-graph.html#laps) | Related |
| `adcs_enum` · Discovery | [Certificate posture assessment](ad-graph.html#ca-posture) | Related |
| `trust_enum` · Discovery | [Forest & external trust governance](ad-graph.html#trust) | Related |
| `pwspray` · Initial access | [NTLM & legacy auth](ad-graph.html#ntlm) | Direct |
| `asreproast` · Initial access | [Kerberos preauthentication](ad-graph.html#preauth) | Direct |
| `kerberoast` · Initial access | [Kerberos](ad-graph.html#kerberos) | Direct |
| `coerce_relay` · Initial access | [CA audit & enrollment channels](ad-graph.html#ca-audit) | Related |
| `ntlm_reflection` · Initial access | [NTLM & legacy auth](ad-graph.html#ntlm) | Related |
| `cname_relay` · Initial access | [CA audit & enrollment channels](ad-graph.html#ca-audit) | Related |
| `lsass_dump` · Credential security | [Endpoint credential protection](ad-graph.html#credential-protection) | Direct |
| `sam_lsa` · Credential security | [Endpoint credential protection](ad-graph.html#credential-protection) | Related |
| `ntds_dump` · Credential security | [Directory database & backup confidentiality](ad-graph.html#directory-data) | Direct |
| `ticket_dump` · Credential security | [Kerberos](ad-graph.html#kerberos) | Related |
| `dpapi` · Credential security | [Endpoint credential protection](ad-graph.html#credential-protection) | Related |
| `dmsa_ouroboros` · Credential security | [Service identity assurance](ad-graph.html#service-principal-review) | Related |
| `timeroasting` · Credential security | [Computer account lifecycle](ad-graph.html#machine) | Related |
| `gpp_cpassword` · Credential security | [Legacy Group Policy data](ad-graph.html#legacy-policy) | Direct |
| `acl_abuse` · Privilege boundaries | [Directory ACLs](ad-graph.html#acl) | Related |
| `gpo_abuse` · Privilege boundaries | [Group Policy](ad-graph.html#gpo) | Direct |
| `dnsadmins` · Privilege boundaries | [DNS & time](ad-graph.html#dns) | Related |
| `machineaccountquota` · Privilege boundaries | [Computer account lifecycle](ad-graph.html#machine) | Related |
| `unconstrained_deleg` · Privilege boundaries | [Delegation governance](ad-graph.html#delegation) | Related |
| `constrained_deleg` · Privilege boundaries | [Delegation governance](ad-graph.html#delegation) | Related |
| `rbcd` · Privilege boundaries | [Delegation governance](ad-graph.html#delegation) | Related |
| `shadow_creds` · Privilege boundaries | [Identity change integrity](ad-graph.html#identity-change) | Related |
| `adcs_esc1` · Privilege boundaries | [ESC1 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc2` · Privilege boundaries | [ESC2 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc3` · Privilege boundaries | [ESC3 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc4` · Privilege boundaries | [ESC4 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc5` · Privilege boundaries | [ESC5 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc6` · Privilege boundaries | [ESC6 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc7` · Privilege boundaries | [ESC7 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc8` · Privilege boundaries | [ESC8 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc9` · Privilege boundaries | [ESC9 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc10` · Privilege boundaries | [ESC10 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc11` · Privilege boundaries | [ESC11 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc12` · Persistence and trust | [ESC12 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc13` · Privilege boundaries | [ESC13 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc14` · Privilege boundaries | [ESC14 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc15` · Privilege boundaries | [ESC15 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc16` · Privilege boundaries | [ESC16 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc17` · Privilege boundaries | [ESC17 reference](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `adcs_esc_matrix` · Privilege boundaries | [AD CS taxonomy](../textbook/ADCS-FIELD-GUIDE.md) | Direct |
| `certighost` · Privilege boundaries | [CVE-2026-54121 reference](../research/IDENTITY-CVES.md) | Direct |
| `resetnightmare` · Privilege boundaries | [CVE applicability & patch evidence](ad-graph.html#cve-review) | Unverified label |
| `nopac` · Privilege boundaries | [CVE-2021-42278 reference](../research/IDENTITY-CVES.md) | Direct |
| `sites_acl_abuse` · Privilege boundaries | [Directory ACLs](ad-graph.html#acl) | Related |
| `pth` · Remote access | [Remote administration boundaries](ad-graph.html#remote) | Direct |
| `ptt` · Remote access | [Remote administration boundaries](ad-graph.html#remote) | Direct |
| `opth` · Remote access | [Kerberos](ad-graph.html#kerberos) | Related |
| `wmi_exec` · Remote access | [Remote administration boundaries](ad-graph.html#remote) | Related |
| `rdp_lateral` · Remote access | [Remote administration boundaries](ad-graph.html#remote) | Related |
| `wmi_fileless` · Remote access | [ITDR & telemetry](ad-graph.html#telemetry) | Related |
| `dcsync` · Persistence and trust | [Directory replication](ad-graph.html#replication) | Direct |
| `adminsdholder` · Persistence and trust | [Protected account governance](ad-graph.html#protected) | Related |
| `golden` · Persistence and trust | [Kerberos](ad-graph.html#kerberos) | Direct |
| `diamond` · Persistence and trust | [Kerberos](ad-graph.html#kerberos) | Related |
| `silver` · Persistence and trust | [Kerberos](ad-graph.html#kerberos) | Related |
| `skeleton_key` · Persistence and trust | [Domain controllers](ad-graph.html#dc) | Related |
| `golden_cert` · Persistence and trust | [CA key custody & revocation](ad-graph.html#key-management) | Related |
| `dcshadow` · Persistence and trust | [Directory replication](ad-graph.html#replication) | Related |
| `sidhistory` · Persistence and trust | [Forest & external trust governance](ad-graph.html#trust) | Related |
| `trust_ticket` · Hybrid identity | [Forest & external trust governance](ad-graph.html#trust) | Related |
| `aadconnect` · Hybrid identity | [Entra synchronization](ad-graph.html#sync) | Related |
| `prt_pivot` · Hybrid identity | [Session & token lifecycle](ad-graph.html#session) | Related |
| `passkey_replay` · Hybrid identity | [Phishing-resistant authentication](ad-graph.html#mfa) | Related |
