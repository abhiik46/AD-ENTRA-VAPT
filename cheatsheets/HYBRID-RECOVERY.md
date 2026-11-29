# Hybrid identity & recovery checklist

Synchronization boundaries, dependencies, backup and incident recovery.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Architecture

Distinguish directory source of authority, synchronization engine and authentication method. Password hash synchronization, pass-through authentication and federation have different service dependencies. Cloud Sync and Connect Sync are distinct implementations; verify supported features and topology before changing settings.

## Evidence checklist

Record sync scope, server or agent inventory, owners, service identities, last successful sync, protected administrative access, monitoring and recovery documentation. Identify source authority for each attribute. Never attach a deliberately vulnerable forest to a production tenant.

## Recovery planning

Prepare a documented incident escalation path, supported restore strategy, offline backups with restricted access, recovery objectives and dependency map. Validate recoverability in a dedicated test environment; a backup success message alone does not prove restore capability.

## Lab and expected evidence

Draw a fictional two-site AD and Entra architecture. Mark trust boundaries, sync direction, authentication dependencies and responsible teams. Simulate a sync outage on paper; document what remains available, what needs verification and who approves recovery.

## Self-check

Why is synchronization different from authentication? Synchronization transfers identity attributes; authentication determines how an identity proves itself.

## References
- [Microsoft Entra documentation](https://learn.microsoft.com/en-us/entra/)
