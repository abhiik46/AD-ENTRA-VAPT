# OAuth & workload identity security

App registrations, token claims, consent and credential lifecycle.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Identity model

An app registration defines an application; a service principal represents it in a tenant. OAuth delegates authorization; OIDC adds an authentication layer. Delegated permissions operate in user context, whereas application permissions operate without a signed-in user. Access tokens have resource-specific audiences and lifetimes.

## Claims reference

iss identifies issuer, aud identifies intended audience, exp describes expiration, and scp or roles may describe permissions depending on the token and flow. Decoding a token is not validation. Signature, issuer, audience, lifetime and protocol context must be checked by the relying party. Never paste live bearer tokens into public tools.

## Configuration review

Record app owners, business purpose, consent grants, credential expiry and last observed usage. Prefer supported managed identities or workload federation where appropriate; distinguish credential type from actual permission. Conditional Access for workload identities has specific licensing and supported principal scope; do not assume user policies apply.

## Lab and expected evidence

Use a dummy claims object with fictional issuer, audience and expiration. Explain which claim a test resource should validate and why. In a test tenant, inspect a test app with no privileged grant and identify its owner and service principal. Delete the app only through an approved lab change.

## Self-check

Does a signed token establish permission for every API? No; the resource must validate the token and authorize the requested operation.

## References
- [Workload identity Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Entra RBAC overview](https://learn.microsoft.com/en-gb/entra/identity/role-based-access-control/custom-overview)
