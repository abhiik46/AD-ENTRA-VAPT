# Detection and response

## Learning objective
Explain the architecture, inspect authorized configuration and communicate risk.

## Theory
Identity monitoring correlates authentication, directory changes and cloud audit activity. Baselines and business context reduce false positives.

## Practical exercise
Generate a normal test-user sign-in and group membership change. Record timestamps, actor, target and event source. Build a timeline.

## Expected result
A documented observation with timestamp, scope and sanitized evidence. Record actual results rather than assuming success.

## Troubleshooting
Check audit settings, log retention and time zone before interpreting missing events.

## Interview question
Does a failed sign-in prove an attack? No; correlate with context.

## Assessment
Explain the concept in your own words, identify a relevant security control and write a remediation or verification criterion.

## Reading
See [research library](../research/RESOURCES.md).
