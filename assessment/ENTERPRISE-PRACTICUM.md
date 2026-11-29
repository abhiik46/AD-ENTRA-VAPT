# Enterprise assessment practicum

This is a fictional, offline exercise. It does not represent any real customer or a tested environment. Read the observations in [the synthetic dataset](SYNTHETIC-CONTROLS.csv), classify each as Pass, Fail or Unknown, then compare the answer and retest columns. The web portal hides answers until you choose a status.

## Engagement sequence
- Scope: list approved forest/tenant, assessment dates, excluded assets, contact and stop conditions. Agree on read-only collection first; use separate approval for changes.
- Discovery: establish asset owners, OS and licensing, directory boundaries, recovery dependencies, and telemetry availability. Do not assume one domain inventory covers a forest.
- Evidence: record source, timestamp, control, expected policy, observed state, confidence and collection limitations.
- Validate: distinguish policy existence from enforcement, direct from effective access, and missing evidence from negative evidence.
- Prioritize: evaluate criticality, business impact, confidence and compensating controls. Do not convert a configuration observation into a fabricated CVSS score.
- Remediate: assign owner, approved change, regression test, rollback and target date.
- Retest: establish actual effective state and preserve dated evidence. Risk acceptance is separate from verified closure.

## Worked example
EN-01: a policy is present but report-only. The test environment requires enforcement after approval. Therefore Fail is the appropriate classification for this stated requirement; do not claim every user lacks MFA because other policies may apply. Review actual sign-in outcomes, exclusions, dependency and emergency access before enforcement. Retest with authorized normal sign-ins; record results and owner sign-off.

HY-02: a successful backup job without restore-test evidence is Unknown for recoverability, not Fail for backup creation. Obtain an independently verified supported restore in an isolated environment, and document RTO/RPO evidence.

## Results and acceptance
The provided answer key contains 4 Pass, 5 Fail and 6 Unknown observations. Report counts separately; never exclude Unknown silently. A passing lab exercise does not certify a real environment.

## Reference material
- [Microsoft AD security assessment](https://learn.microsoft.com/en-us/services-hub/microsoft-engage-center/health/getting-started-adsecurity)
- [Entra Conditional Access planning](https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access)
- [Forest recovery guidance](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-determine-how-to-recover)
- [Report template](REPORT-TEMPLATE.md)
