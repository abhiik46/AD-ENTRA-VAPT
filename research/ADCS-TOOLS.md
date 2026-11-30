# Identity assessment tool catalog

Research date: 2026-11-30. This is a curated set of 28 existing projects and 21 additional identity assessment resources, not an exhaustive inventory of every repository or fork. Public repository pages or indexed descriptions were reviewed. No code was downloaded, executed, or independently security-reviewed; exact release coverage, licensing and maintenance should be rechecked before adoption. Tool names and roles are descriptive, not endorsements. Keep all testing within authorized environments.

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

## Entra and enterprise assessment additions

### Maester

Microsoft 365 and Entra security configuration tests. Pin a supported release; test coverage and tenant permissions vary.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://github.com/maester365/maester)

### ScubaGear

Compares Microsoft 365 configuration with CISA SCuBA baseline policies. Review tenant scope, license requirements and exceptions.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://github.com/cisagov/ScubaGear)

### Microsoft Graph PowerShell

API wrapper for approved identity administration and evidence collection. Not a scanner; API permissions and resource scope govern what can be retrieved or changed.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://github.com/microsoftgraph/msgraph-sdk-powershell)

### Microsoft365DSC

Configuration extraction, reporting and desired-state management for Microsoft 365. Applying configurations changes the environment; review separately from assessment.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://github.com/Microsoft365DSC/Microsoft365DSC)

### AzureADAssessment

Microsoft-published assessment reference and tooling. Check project maintenance, supported modules and applicable tenant permissions before use.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://github.com/AzureAD/AzureADAssessment)

### Windows Security Compliance Toolkit

Microsoft baseline comparison and policy tooling. Baseline suitability depends on supported Windows version and business requirements.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://learn.microsoft.com/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10)

### Microsoft Defender for Identity

Product posture assessments and sensor telemetry for supported identity services; licensing and coverage determine what is visible.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment)

### Microsoft Entra access reviews

Reviews approved access lifecycle and reviewer decisions; applicability depends on license and resource scope.

**Evidence:** Record version or service configuration, assessed scope, date, permissions and evidence quality.

**Limitations:** Check support and licensing, use approved access and cross-check against source configuration. Not independently executed.

[Upstream reference](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview)

## Windows and identity diagnostics

### Active Directory PowerShell

Approved domain and forest inventory; use RSAT and documented read access.

**Evidence and limitation:** Domain identity, role and scope records. A successful domain query does not establish forest-wide coverage.

[Official documentation](https://learn.microsoft.com/powershell/module/activedirectory/get-addomain) · [Concept](../docs/ad-graph.html#forest)

### DCDiag

Tests DC service health and selected dependencies. Some tests and flags have different behavior; use only approved diagnostic checks.

**Evidence and limitation:** Health-test result, target DC and collection time. A passing health test does not establish security integrity.

[Official documentation](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag) · [Concept](../docs/ad-graph.html#dc)

### Repadmin

Inspect AD replication status and diagnose consistency problems with authorized read-only reporting.

**Evidence and limitation:** Source, destination, replication status and failure context. Health does not prove authorized access.

[Official documentation](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/diagnose-replication-failures) · [Concept](../docs/ad-graph.html#replication)

### Get-GPOReport

Produces configured GPO reports for authorized policy review.

**Evidence and limitation:** Policy settings, scope and GPO identifiers; separately validate effective client policy.

[Official documentation](https://learn.microsoft.com/en-us/powershell/module/grouppolicy/get-gporeport?view=windowsserver2025-ps) · [Concept](../docs/ad-graph.html#gpo)

### gpresult

Displays resultant applied Group Policy for a user or computer.

**Evidence and limitation:** Applied policy, client context and collection time; not a substitute for reviewing all directory policy configuration.

[Official documentation](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult) · [Concept](../docs/ad-graph.html#gpo)

### certutil

Inspect approved public certificate metadata and revocation information locally. Some other options modify configuration or stores.

**Evidence and limitation:** Issuer, validity and certificate purpose; metadata does not establish AD account mapping.

[Official documentation](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/certutil) · [Concept](../docs/ad-graph.html#mapping)

### Get-LapsDiagnostics

Collects Windows LAPS diagnostic logs and traces for approved troubleshooting.

**Evidence and limitation:** Diagnostic collection status and operational errors. Do not collect password values for posture checks.

[Official documentation](https://learn.microsoft.com/en-us/powershell/module/laps/get-lapsdiagnostics?view=windowsserver2025-ps) · [Concept](../docs/ad-graph.html#laps)

### Sysmon

Records configured endpoint activity for investigation. Deployment and configuration are controlled changes.

**Evidence and limitation:** Event coverage and source context; an event is not a standalone proof of malicious intent.

[Official documentation](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) · [Concept](../docs/ad-graph.html#telemetry)

### Windows Event Collector

Central collection of selected Windows events using configured subscriptions.

**Evidence and limitation:** Source coverage, subscriptions and ingestion evidence. Verify benign events end to end.

[Official documentation](https://learn.microsoft.com/windows/win32/wec/windows-event-collector) · [Concept](../docs/ad-graph.html#coverage)

### Get-WinEvent

Reads Windows event and supported archived event records with scoped filtering.

**Evidence and limitation:** Provider, event ID, timestamp, record and audit coverage. Access to logs is not evidence that all relevant events exist.

[Official documentation](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent?view=powershell-7.5) · [Concept](../docs/ad-graph.html#telemetry)

### Entra sign-in logs

Review authorized sign-in activity, policy outcomes and identity context.

**Evidence and limitation:** Sign-in type, result, resource and applicable policy. Licensing, retention and permissions affect availability.

[Official documentation](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) · [Concept](../docs/ad-graph.html#entra)

### Entra audit logs

Review recorded administrative changes and activity context in the tenant.

**Evidence and limitation:** Actor, operation, target, result, time and business approval. An audit entry does not establish downstream access.

[Official documentation](https://learn.microsoft.com/en-us/azure/active-directory/reports-monitoring/concept-audit-logs) · [Concept](../docs/ad-graph.html#identity-change)

### Azure Resource Graph

Inventory Azure resources across authorized scope and compare with accountable owner records.

**Evidence and limitation:** Resource type, scope and collection date; Azure resource visibility is distinct from tenant identity authorization.

[Official documentation](https://learn.microsoft.com/en-us/azure/governance/resource-graph/overview) · [Concept](../docs/ad-graph.html#inventory)
