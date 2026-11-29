# Windows and networking

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
DNS SRV records locate domain services; time synchronization supports authentication. A domain controller provides directory and authentication services.

## Practical exercise
In your isolated domain, run Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.corp.example.test and compare the result with your DC hostname.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
If no record appears, check client DNS settings, DC DNS service and domain name.

## Interview question
Why does AD depend on DNS? Clients discover directory services through DNS.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
