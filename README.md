# AD & Entra Security Academy

An interactive technical reference for Active Directory, AD CS, Microsoft Entra ID and hybrid identity security. Study the architecture, understand exposures, validate evidence and learn how to harden identity infrastructure.

**[Open the interactive academy](https://abhiik46.github.io/AD-ENTRA-VAPT/)** · [Graph Studio source](docs/ad-graph.html) · [Learning library](docs/library.html)

## Start here

| Resource | Purpose |
|---|---|
| [Enterprise simulator](docs/simulator.html) | Northstar fictional enterprise: searchable 2,500-user and 1,500-endpoint inventory, 12 evidence-driven assessments, interactive certificate and Conditional Access models, scripted retest and report export. |
| [Graph Studio](docs/ad-graph.html) | Animated, searchable network of 56 concepts and 82 relationships. Each node opens a technical article, worked example, diagram, knowledge check, evidence checklist and topic references. |
| [Learning roadmap](ROADMAP.md) | 24-week beginner-to-professional study sequence. |
| [Technical textbook](textbook/README.md) | Directory, authentication, PKI, cloud and governance chapters. |
| [Cheatsheets](cheatsheets/README.md) | Concise technical and diagnostic references. |
| [Lab workbook](labs/PRACTICAL-WORKBOOK.md) | Eight Windows/Entra exercises and three executed offline exercises (PKI, CA audit correlation, policy evidence). |
| [Incident atlas](case-studies/REAL-WORLD-INDEX.md) | 54 public incident and campaign studies, with reported facts separated from analysis. |
| [Assessment practicum](assessment/ENTERPRISE-PRACTICUM.md) | Evidence classification, reporting and retesting. |
| [Reference desk](docs/library.html#reference-desk) | ESC1–ESC17, 49 tool and assessment resources, and nine CVE references. |
| [AD CS field guide](textbook/ADCS-FIELD-GUIDE.md) | Certificate infrastructure, taxonomy and assessment. |
| [Flashcard Studio](docs/library.html#flashcards) | 86 interactive cards, topic filters, confidence ratings and spaced review with browser-local progress. |
| [Interview preparation](study/INTERVIEWS.md) | Ten scenario-based interviews, 30 follow-ups, model answers, evidence rubrics and certification reading. [Practice online](docs/library.html#interview-studio). |

## Run locally

Clone the repository or download its ZIP, then open `docs/ad-graph.html` in a browser. The graph does not require a server or external JavaScript dependencies. Open `docs/library.html` for the courses, exercises and incident atlas. On GitHub itself, HTML source is not executed.

For hosted access, enable GitHub Pages from the `main` branch and `/docs` folder in repository settings. The public site is linked above. Check [Actions](https://github.com/abhiik46/AD-ENTRA-VAPT/actions) for deployment and browser-test status.

## Research and quality

[Research library](research/RESOURCES.md) · [Identity tool catalog](research/ADCS-TOOLS.md) · [CVE reference](research/IDENTITY-CVES.md) · [Reference evaluation](research/REFERENCE-REVIEW.md) · [Graph technical reference](docs/AD-GRAPH.md) · [Source coverage review](docs/GRAPH-SOURCE-REVIEW.md) · [Quality checks](QUALITY.md)

Graph relationships describe conceptual dependencies and controls, not confirmed exploitability. Source-linked material and synthetic exercises are intended for authorized learning and assessment. Keep credentials, tokens and client evidence out of public repositories. Three offline exercises passed their checks; live Windows and Entra exercises remain authored, not independently executed. The source review and older diagrams remain available under `docs/` for reference.

