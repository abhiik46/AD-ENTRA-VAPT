# Identity vulnerability reference

Nine selected historical and recent CVEs. A CVE is not a confirmed finding. Vendor affected-product tables and security updates are the authority; consult the live advisory for exact builds, supersedence and severity. Reviewed 2026-11-30. No exploit reproduction is required.

## CVE-2014-1812 — Group Policy Preferences

Historical credential confidentiality flaw; patching alone did not remove old policy artifacts.

**Evidence:** Review vendor bulletin, historical policy cleanup records and approved credential remediation. No secret values belong in reports.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2014/ms14-025) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2014-1812) · [Technical concept](../docs/ad-graph.html#legacy-policy)

## CVE-2020-1472 — Netlogon (Zerologon)

A Netlogon protocol vulnerability affecting domain-controller assurance.

**Evidence:** Review affected builds, Microsoft security updates, current secure Netlogon requirements and compatibility evidence.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2020-1472) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2020-1472) · [Technical concept](../docs/ad-graph.html#dc)

## CVE-2021-42278 — AD DS elevation of privilege

A disclosed directory service vulnerability; historical computer-account behavior is not evidence of current exposure.

**Evidence:** Compare current DC updates with the advisory and verify approved domain-join governance.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2021-42278) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2021-42278) · [Technical concept](../docs/ad-graph.html#machine)

## CVE-2021-42287 — AD DS elevation of privilege

A separate directory authentication-related vulnerability from the same historical release period.

**Evidence:** Verify each applicable DC update and supported authentication behavior independently.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2021-42287) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2021-42287) · [Technical concept](../docs/ad-graph.html#kerberos)

## CVE-2022-26923 — AD DS certificate identity validation

A certificate authentication elevation-of-privilege flaw associated with changes to certificate binding requirements.

**Evidence:** Review applicable updates and KB5014754 together; validate ordinary mapping under supported enforcement.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2022-26923) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2022-26923) · [Technical concept](../docs/ad-graph.html#mapping)

## CVE-2022-37966 — Windows Kerberos RC4-HMAC

A Kerberos encryption-related elevation-of-privilege vulnerability.

**Evidence:** Check applicable security updates and approved encryption compatibility evidence; do not infer current exposure from historical ticket data.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2022-37966) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2022-37966) · [Technical concept](../docs/ad-graph.html#kerberos)

## CVE-2022-37967 — Windows Kerberos PAC

A Kerberos elevation-of-privilege vulnerability involving authentication assurance.

**Evidence:** Review vendor update and enforcement guidance for the actual build; validate ordinary authentication.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2022-37967) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2022-37967) · [Technical concept](../docs/ad-graph.html#kerberos)

## CVE-2024-49019 — AD CS application policy (ESC15)

A disclosed certificate-services elevation-of-privilege issue.

**Evidence:** Compare current CA updates and relevant template policy; verify legitimate issuance after remediation.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-49019) · [Additional reference](https://nvd.nist.gov/vuln/detail/CVE-2024-49019) · [Technical concept](../docs/ad-graph.html#template)

## CVE-2026-54121 — AD CS Certighost

Microsoft published a July 14, 2026 security update for this AD CS elevation-of-privilege issue.

**Evidence:** Check applicable vendor updates and approved CA/DC inventory; review Microsoft Defender research for investigation context.

**Validation:** Validate installed or superseding updates against the official affected-product table, then collect dated retest evidence. Check NVD and CISA KEV for current context; do not infer exploitability from the CVE ID.

[Microsoft advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-54121) · [Additional reference](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/detecting-cve-2026-54121-certighost-with-microsoft-defender/4542861) · [Technical concept](../docs/ad-graph.html#cve-review)
