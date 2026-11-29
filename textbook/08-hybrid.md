# Hybrid identity

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
PHS, PTA and federation have different authentication dependencies. Synchronization infrastructure is a sensitive trust boundary.

## Practical exercise
Draw a hypothetical hybrid architecture showing source of authority, synchronization scope and authentication dependencies. Do not connect a vulnerable lab to a live tenant.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
Identify whether the architecture uses Cloud Sync or Connect; avoid assuming features are identical.

## Interview question
Does PHS synchronize plaintext passwords? No.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
