# AD architecture

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
Forests share schema and configuration; domains partition directory data. OUs organize objects and delegate administration. GPOs apply configuration.

## Practical exercise
Create a test OU and standard user in ADUC; inspect Get-ADDomain and Get-ADForest. Apply a harmless desktop policy to the test OU.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
Check OU placement, policy inheritance and gpresult if policy is absent.

## Interview question
Is an OU a security boundary? No; it is an administrative container.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
