# Entra access policy & governance

MFA, Conditional Access, PIM, sign-in evidence and access reviews.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Control architecture

Entra directory roles manage directory objects and tenant services; Azure resource roles govern Azure resources. Conditional Access evaluates sign-in context and applies policy. PIM governs eligible and time-bound privileged role assignments. MFA registration and actual MFA enforcement are different measurements.

## Portal cheatsheet

In the authorized test tenant, review Entra ID > Monitoring & health > Sign-in logs; Protection > Conditional Access; and Identity Governance > Privileged Identity Management where available. Portal navigation, roles and licensing can vary. Start with read-only roles and do not grant admin privileges merely for learning.

## Assessment method

Record enabled policies, report-only policies, target groups, excluded populations, grant requirements and emergency access design. Check the actual sign-in policy results before drawing conclusions. Separate user sign-ins from service principal sign-ins. Use report-only policy testing before approved enforcement.

## Lab and expected evidence

Review a fictional policy requiring MFA for a test app, then compare a synthetic sign-in result and exclusions. Write a coverage matrix for employees, guests, administrators and emergency accounts. If licensing prevents access, document the limitation rather than treating the policy as absent.

## Self-check

Why is a report-only policy not an enforced control? It evaluates what would happen but does not apply the blocking or grant decision.

## References
- [Conditional Access reporting](https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-insights-reporting)
- [Entra built-in roles](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference)
- [Access activity logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-access-activity-logs)
