# AD CS tooling and research catalog

Research date: 2026-11-30. This is a curated set of 28 distinct GitHub projects, not an exhaustive inventory of every repository or fork. Public repository pages or indexed descriptions were reviewed. No code was downloaded, executed, or independently security-reviewed; exact release coverage, licensing and maintenance should be rechecked before adoption. Tool names and roles are descriptive, not endorsements. Keep all testing within authorized environments.

## Tool directory

| Project | Role | Technology | Guide contribution |
|---|---|---|---|
| [Certipy](https://github.com/ly4k/Certipy) | AD CS research | Python | Study enumeration output, taxonomy and version-specific assessment coverage; dual-use project. |
| [Certify](https://github.com/GhostPack/Certify) | AD CS research | C# | Windows-focused research and assessment; dual-use project. |
| [PSPKIAudit](https://github.com/GhostPack/PSPKIAudit) | Audit | PowerShell | Review CA and published-template configuration and historical requests. |
| [Locksmith](https://github.com/jakehildreth/Locksmith) | Audit and remediation | PowerShell | Identify common configuration problems; review changes before applying. |
| [Locksmith2](https://github.com/jakehildreth/Locksmith2) | Audit and remediation | PowerShell | Compare findings, dashboard output and remediation proposals; upstream describes ESC1–ESC16 coverage. |
| [ADCSAudit](https://github.com/moscowchill/ADCSAudit) | Audit | PowerShell | Community read-only auditor; independently inspect source and cross-check results. |
| [CertifEye](https://github.com/glides/CertifEye) | Audit and evidence | PowerShell | Historical issuance, configuration evidence, scrubbing and reports; never publish the identity map. |
| [CertiHound](https://github.com/0x0Trace/Certihound) | Graph analysis | Python | Study graph export interoperability; independently verify tool coverage. |
| [BloodHound](https://github.com/SpecterOps/BloodHound) | Graph analysis | Mixed | Understand identity relationship graphs; do not equate an edge with confirmed compromise. |
| [PingCastle](https://github.com/netwrix/pingcastle) | Directory posture | C# | Context for broader directory risk; not a full AD CS audit replacement. |
| [PSPKI](https://github.com/Crypt32/PSPKI) | PKI administration | PowerShell | Inspect and administer CA infrastructure; distinguish read-only from modifying functions. |
| [ADCSTemplate](https://github.com/GoateePFE/ADCSTemplate) | Template administration | PowerShell | Template export/import and lab configuration management; changes require approval. |
| [ADCSTools](https://github.com/richardhicks/adcstools) | PKI administration | PowerShell | Template, CA and CRL administration; use controlled change management. |
| [Certitude](https://github.com/NoMoreFood/Certitude) | PKI administration | Windows GUI | CA and certificate management, CRL validation and CA statistics. |
| [SID extension policy module](https://github.com/PKISolutions/ADCS-SID-Extension-Policy-Module) | Certificate mapping | Native CA module | Research SID extension policy; not a universal patch or supported replacement for Microsoft updates. |
| [OpenSSL](https://github.com/openssl/openssl) | Certificate analysis | C / CLI | Inspect public certificates and chains locally. |
| [cryptography](https://github.com/pyca/cryptography) | Certificate analysis | Python | Parse X.509 certificates locally for inventory and reporting. |
| [ZLint](https://github.com/zmap/zlint) | Certificate lint | Go | Web PKI standards linting; does not establish AD CS security. |
| [pkilint](https://github.com/digicert/pkilint) | Certificate lint | Python | RFC-oriented PKI structure validation; not an ESC scanner. |
| [certfinder](https://github.com/krisiasty/certfinder) | Certificate inventory | Go | Discover certificate files and validity metadata in approved local datasets. |
| [PKI toolbox](https://github.com/youkyi/pki-toolbox) | Certificate analysis | Web | Decode certificate formats; prefer offline synthetic data and review code before use. |
| [Checkmk PKI monitor](https://github.com/Madfrog75/checkmk-pki-monitor) | Monitoring | Checkmk plugin | Track AD CS certificate expiry; validate monitoring coverage. |
| [Certiception](https://github.com/srlabs/Certiception) | Detection | Honeypot | Study decoy alert design; only deploy with approval in an isolated test environment. |
| [Sigma](https://github.com/SigmaHQ/sigma) | Detection | YAML | Study portable detection rule format; validate event fields and local coverage. |
| [Microsoft Sentinel content](https://github.com/Azure/Azure-Sentinel) | Detection | KQL / templates | Reference for analytics and SIEM integration; rules need local validation. |
| [SIGMA detection rules](https://github.com/mdecrevoisier/SIGMA-detection-rules) | Detection | YAML | Community rule collection including AD CS; check license and test against logs. |
| [SSCA](https://github.com/peteGGG/Toolkit-SSCA) | Monitoring coverage | PowerShell | Review SOC visibility coverage for directory and CA systems. |
| [AD Hardening Playbook](https://github.com/pslorenz/AD-Hardening-Playbook) | Hardening research | Markdown | Community reference for remediation and rollback; check Microsoft guidance independently. |

## Selection by assessment stage
- Foundation: Windows certificate consoles, PSPKI, OpenSSL, synthetic certificates.
- Inventory and assessment: approved CA/template metadata; PSPKIAudit, Locksmith audit capabilities, manual evidence.
- Cross-validation: compare outputs against authoritative configuration, policy and patch state. Graphs support analysis but do not prove unauthorized access.
- Historical evidence: review authorized CA issuance records and correlate with directory logs.
- Remediation: separate assessment from change execution. Require owner approval, backup, rollback, maintenance window and regression testing.
- Monitoring: validate CA auditing, event forwarding and SIEM ingestion; tune detection against benign issuance patterns.

## Microsoft references
- [AD CS administration, delegation and audit](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)
- [KB5014754 certificate authentication changes](https://support.microsoft.com/help/5014754)
- [Strong certificate mapping troubleshooting](https://techcommunity.microsoft.com/blog/AskDS/understanding-and-troubleshooting---strong-certificate-name-mapping-in-active-di/4451386)
- [Australian Signals Directorate AD compromise guidance](https://www.cyber.gov.au/publication/detecting-and-mitigating-active-directory-compromises)

## Evidence schema
For each observation record tool/version, date, authorized scope, asset identifier, source of evidence, observed state, expected state, business impact, confidence, remediation owner and retest result. A missing or denied query is not a pass. Store raw evidence privately. Never publish PFX files, private keys, real identity maps, secrets or raw production exports.

## Learning order
1. PKI concepts and certificate anatomy.
2. Template lifecycle, approval and CA administration.
3. Read-only posture assessment and comparison of outputs.
4. Strong certificate mapping and patch applicability.
5. Issuance records, detection, reporting and controlled remediation.
