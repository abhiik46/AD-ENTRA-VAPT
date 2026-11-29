# AD operations & troubleshooting

DNS, replication, time, GPO and diagnostic commands.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Architecture

AD DS relies on DNS for service location, Kerberos for authentication and replication for consistent directory state. A site represents network topology, not a separate domain. FSMO roles coordinate specific operations; ordinary authentication can use multiple DCs.

## Diagnostic reference

Run these only on authorized lab systems. RSAT is needed for AD PowerShell commands.

```powershell
Get-ADDomain
Get-ADForest
w32tm /query /status
gpresult /r
repadmin /replsummary
```

## Interpretation

Check time source and clock offset before interpreting Kerberos failures. Compare replication failures and largest delta against topology and schedule; an unreachable DC does not establish a compromised DC. gpresult identifies applied policies for the current context; investigate OU placement, filtering and connectivity before changing policy.

## Lab and expected evidence

On a joined test client, record the domain name, time status and applied user policies. On an authorized management host, record replication summary. Compare to the expected lab topology. If a result is missing, inspect DNS, network reachability, privileges and RSAT installation. Never force replication to conceal a problem.

## Self-check

Why can a GPO exist without applying? Scope, filtering, inheritance, replication or client processing can prevent application.

## References
- [Microsoft GPO troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/windows-server/group-policy/applying-group-policy-troubleshooting-guidance)
