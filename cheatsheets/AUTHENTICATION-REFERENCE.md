# Kerberos, LDAP & NTLM reference

Ticket lifecycles, protocol distinctions and control validation.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Protocol model

Kerberos uses a KDC, a ticket-granting ticket and service tickets; LDAP is a directory protocol and SMB is a file sharing protocol. NTLM is a legacy challenge-response authentication family. Signing provides integrity, not necessarily confidentiality. TLS encrypts transport; channel binding associates authentication with the protected channel.

## Read-only commands

Use a standard test user session and only approved lab logs.

```powershell
klist
Get-SmbClientConfiguration | Select-Object RequireSecuritySignature
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625; StartTime=(Get-Date).AddHours(-1)} -MaxEvents 20
```

## Control assessment

Review LDAP signing and channel binding, SMB signing, NTLM dependencies and Kerberos encryption policy separately. Windows Server 2025 defaults differ from earlier releases and upgraded systems can retain settings. Inventory dependencies before enforcement; do not assume TLS is equivalent to every authentication control.

## Lab and troubleshooting

Sign in normally, inspect your own ticket cache, then compare authorized logon events to the expected account and timestamp. Missing events may reflect audit policy or permissions. No ticket cache entry may reflect the authentication method, session or timing rather than an error.

## Self-check

What is the difference between 4768 and 4769? They describe Kerberos TGT and service ticket requests respectively; audit configuration and event versions affect available fields.

## References
- [LDAP signing overview](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing)
- [Kerberos troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/troubleshoot-kerberos-sso-issues)
