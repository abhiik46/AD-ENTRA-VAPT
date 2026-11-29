# Research intake and reference evaluation

Reviewed 2026-11-30. References are attributed, not copied wholesale. External code has not been independently executed or audited.

| User-supplied reference | What was inspected | How the academy uses it |
|---|---|---|
| [VAPT-precompiled-binaries](https://github.com/navaltiger/VAPT-precompiled-binaries) | Repository metadata and README; a fork containing precompiled Windows tools categorized by function | Tool provenance, version tracking and safe handling. Do not mirror unknown executables. |
| [GOAD](https://orange-cyberdefense.github.io/GOAD/) | Documentation home, main lab, Light/Mini and troubleshooting pages | Isolated lab selection, topology awareness and reproducible evidence-based exercises. |
| [Cyberintelsys AD assessment](https://cyberintelsys.com/active-directory-security-assessment/) | Indexed description and methodology search results; direct page fetch failed | Scope, evidence, business impact, remediation and retest structure. No proprietary methodology reproduced. |
| [AD-Attacks](https://github.com/AD-Attacks/Active-Directory-Penetration-Testing) | Repository metadata and README; protocol-based structure and GitBook navigation | Topic taxonomy, cross-links and easy reference navigation. |

## GOAD selection
The main GOAD documentation describes five VMs, three domains and two forests, including Windows Server 2016/2019 systems. This is a deliberately vulnerable environment, not a current production baseline. The project lists Light, Mini and other lab variants and multiple hypervisor providers. For a 32 GB machine start with the small two-VM foundation in our workbook, or evaluate the smallest documented GOAD variant; exact memory depends on the provider and workload. Check Windows evaluation licensing, host capacity and isolation before provisioning. Do not expose lab services to the internet or sync the lab to a production tenant.

## Reference priority
1. Official vendor protocol and product documentation for current configuration and supported recovery.
2. Primary incident reports for historical facts.
3. Upstream open-source documentation for tool capabilities and version-specific behavior.
4. Community guides for learning structure; independently verify claims.

## Binary provenance checklist
Record upstream owner/repository, source commit or release tag, license, operating-system/runtime compatibility, expected SHA-256 where published, local SHA-256, signature status where applicable, review date and approved lab scope. Prefer source or official releases. A matching hash establishes byte equality only against a trusted expected value, not safety. Do not disable endpoint protection to run an unfamiliar file. Do not upload proprietary binaries or private customer data to public scanning services.

For an already approved local file, inspect metadata without executing it:
```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\approved-tool.exe
Get-AuthenticodeSignature -LiteralPath .\approved-tool.exe | Select-Object Status,StatusMessage
```
No binaries are redistributed or required for the workbook.

## Independent technical sources
- [Microsoft AD security assessment](https://learn.microsoft.com/en-us/services-hub/microsoft-engage-center/health/getting-started-adsecurity)
- [AD DS security tier model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model)
- [Microsoft Security Compliance Toolkit](https://learn.microsoft.com/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10)
- [Entra security practices](https://learn.microsoft.com/entra/architecture/secure-best-practices)
- [Entra application security operations](https://learn.microsoft.com/en-us/entra/architecture/security-operations-applications)
- [Conditional Access deployment](https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access)
- [AD forest recovery](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)
