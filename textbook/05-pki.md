# AD CS and PKI

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
A CA issues certificates based on templates and policy. Enrollment rights, identity mapping, EKUs and approval requirements determine risk.

## Practical exercise
On a dedicated test CA, inspect template properties in the certificate templates console and document enrollment groups, EKUs and approval requirements without requesting privileged certificates.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
If templates are absent, check CA type, permissions and published templates.

## Interview question
Why review enrollment permissions? Broad enrollment combined with unsafe template settings can undermine identity assurance.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
