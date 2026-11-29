# Application and workload identities

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
An application registration describes an application; a service principal is its tenant-local representation. Delegated permissions act with a user, application permissions act without one.

## Practical exercise
Create a test app registration with no privileged grants; inspect its enterprise application and ownership. Delete it after documenting the relationship.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
Check tenant context and app registration policy. Never grant broad consent merely for training.

## Interview question
Why prefer managed identities? They reduce the need to manage long-lived application secrets.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
