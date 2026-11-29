# AD CS & certificate assessment cheatsheet

Certificate anatomy, issuance policy, CA audit and retest.

**Scope:** Authorized lab or approved read-only assessment. Exercises are authored, not independently executed. Avoid storing real identities, secrets or raw customer evidence.

## Certificate anatomy

A certificate contains a public key, issuer, subject, validity interval, serial number and extensions. A private key is separate sensitive material. SAN lists alternate identities, EKU constrains intended uses, and CRL/OCSP communicate revocation status. A chain validates issuer trust; identity mapping is a separate decision.

## Inspection reference

Inspect a synthetic public certificate or authorized CA settings, not private keys.

```powershell
certutil -dump lab-public.cer
certtmpl.msc
certsrv.msc
openssl x509 -in lab-public.pem -noout -subject -issuer -dates
```

## Assessment matrix

Document template purpose, publication status, approved enrollment population, administrative owner, approval requirements, mapping and patch level. Distinguish template-level policy, CA-level policy, endpoint configuration and host protection. Check Defender for Identity assessment coverage against actual sensor deployment and licensing.

## Detection and retest

CA request and issuance records can be correlated with events 4886 and 4887 where auditing is configured. Compare request IDs in the context of the issuing CA, and use timestamps and change approvals. Test ordinary enrollment, renewal and application authentication after approved fixes. A valid certificate alone does not prove a successful sign-in.

## Lab and expected evidence

Inspect a synthetic certificate and record issuer, subject, validity and EKU. Open the template console in the isolated CA lab, identify approved template properties and record deviations from a fictional business requirement. Do not collect or publish PFX files.

## References
- [Microsoft CA administration and auditing](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/secure-delegate-audit-certification-authority)
- [Certificate posture assessments](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)
- [AD CS request and renewal](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/request-renew-certificates-certificates-mmc)
- [KB5014754](https://support.microsoft.com/help/5014754)
