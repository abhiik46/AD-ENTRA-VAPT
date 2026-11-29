# Authentication protocols

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
Kerberos uses tickets, LDAP accesses directory objects, NTLM uses challenge-response, and SMB provides file sharing. Authentication and authorization are distinct.

## Practical exercise
Sign in as a lab user and inspect klist and authorized DC security logs. Compare event 4768 and 4769.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
Check time, DNS and audit policy; cached tickets may affect observations.

## Interview question
What distinguishes a TGT from a service ticket? A TGT supports requests for service tickets; a service ticket is scoped to a service.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
