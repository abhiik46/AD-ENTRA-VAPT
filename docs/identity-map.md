# Identity relationship map

```mermaid
graph TD
 A[AD users] --> B[Groups and ACLs]
 B --> C[Directory resources]
 D[Certificate policies] --> A
 A --> E[Hybrid sync boundary]
 E --> F[Entra identities]
 F --> G[Directory roles]
 F --> H[Application consent]
 G --> I[Governance and monitoring]
 H --> I
 C --> I
```

Each edge represents an authorization or trust relationship, not proof of exploitation. Record owner, scope, effective permission and control coverage.