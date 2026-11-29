# AD & Entra VAPT Academy

A free-first, beginner-to-professional identity security study path. 24 weeks, six days per week, 3–4 hours daily (432–576 hours). Designed for a 32 GB laptop.

## Interactive study portal

[Open portal source (docs/index.html)](docs/index.html) — searchable guide library, category and difficulty filters, light/dark theme, copyable read-only examples, quizzes and browser-local study progress.

To publish the site, open **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/docs**, and save. The expected URL is https://abhiik46.github.io/AD-ENTRA-VAPT/ (hosting not yet verified). The HTML can also be opened locally after cloning the repository.

## Start here
- [24-week roadmap](ROADMAP.md)
- [Lab setup](labs/SETUP.md)
- [Research library and LinkedIn references](research/RESOURCES.md)
- [Assessment fieldbook](assessment/FIELDBOOK.md)
- [Interview and certification preparation](study/INTERVIEWS.md)

## Learning tracks
AD DS → authentication → permissions and PKI → Entra ID → cloud authorization → hybrid identity → ITDR → enterprise reporting.

Use only systems you own or have explicit authorization to assess. Keep intentionally vulnerable labs isolated. Never publish real credentials, tokens, tenant exports or client evidence.

## Status
Initial curriculum and assessment reference published. Daily textbook chapters, expanded interview bank and independently executed labs remain future work. LinkedIn redirects are not all verified. External resources remain subject to their original licenses.

## Expanded academy
- [Textbook chapters](textbook/README.md)
- [Documentation home](docs/index.md)
- [Identity relationship map](docs/identity-map.md)
- [Certification guide](study/CERTIFICATIONS.md)
- [Enterprise case studies](case-studies/README.md)
- [Report template](assessment/REPORT-TEMPLATE.md)
- [Quality and release gates](QUALITY.md)

A local Markdown link-check workflow is configured; execution has not been verified. GitHub Pages hosting, full ZIP migration and external URL validation remain pending.

## AD CS specialism
- [AD CS field guide](textbook/ADCS-FIELD-GUIDE.md)
- [28-project AD CS tooling and research catalog](research/ADCS-TOOLS.md)

## Technical cheatsheet library

[Browse eight technical cheatsheets](cheatsheets/README.md) or use the [interactive portal](docs/index.html), including full-text search, in-page reading, code copying and local progress tracking. The new guides are based on Microsoft documentation and independent educational explanations. Exercises remain unexecuted; verify settings and licensing for your environment.

## Real-world identity incident atlas

[Explore 54 public incident and campaign studies](case-studies/REAL-WORLD-INDEX.md): 27 AD DS, 19 Entra and 8 hybrid entries. The [interactive portal](docs/index.html#incidents) includes search, track and type filters and expandable incident explanations. Each entry separates reported facts from defensive investigation, hardening and classroom exercises. Source review includes indexed extracts and selected article text; case studies are not full forensic reconstructions.

## Practical academy expansion

- [Eight practical labs](labs/PRACTICAL-WORKBOOK.md) — prerequisites, step-by-step procedures, expected observations, troubleshooting and completion criteria.
- [Enterprise assessment practicum](assessment/ENTERPRISE-PRACTICUM.md) — fifteen fictional control decisions and worked evidence interpretation.
- [Synthetic evidence dataset](assessment/SYNTHETIC-CONTROLS.csv) — offline exercise and answer key.
- [Reference review and tool provenance](research/REFERENCE-REVIEW.md) — four supplied references plus official technical guidance.

Both lab and practicum experiences are embedded in the [interactive portal](docs/index.html). Lab execution remains unverified; the practicum is deliberately synthetic. No external executable has been mirrored or executed.

## Interactive identity exposure atlas

[Open the visual atlas source](docs/identity-atlas.html) · [Read the map workbook](docs/IDENTITY-ATLAS.md)

Twelve conceptual maps with 48 selectable nodes and 36 labeled trust relationships. Includes search, track filters, zoom, keyboard navigation, dark/light mode, evidence review, remediation and browser-local progress. These are fictional architectural maps, not executable attack chains or automated analysis of a real environment. The supplied reference site could not be retrieved; the design is original and based on Microsoft exposure and governance documentation.

Live site (requires configured Pages): https://abhiik46.github.io/AD-ENTRA-VAPT/identity-atlas.html

## AD Graph Studio

[Graph Studio HTML](docs/ad-graph.html) · [Concept reference](docs/AD-GRAPH.md)

A standalone connected educational risk graph with 56 concepts, 82 relationships and six knowledge domains. Click a node for technical context, risk, evidence, detection, controls and a synthetic exercise. Includes neighborhood view, search, filters, zoom, relationship labels, themes and browser-local review progress. Relationships are conceptual, not an executable attack chain or proof of reachability.

**Offline:** download `docs/ad-graph.html` from GitHub using its Raw/download control, save it as HTML and open in your browser. No server or dependencies are needed. **Hosted:** https://abhiik46.github.io/AD-ENTRA-VAPT/ad-graph.html (requires Pages deployment).

### Graph Studio v2 — source-informed expansion

[Source audit and gap analysis](docs/GRAPH-SOURCE-REVIEW.md) · [Expanded technical reference](docs/AD-GRAPH.md) · [Interactive graph](docs/ad-graph.html)

56 original concepts, 82 conceptual relationships, six domains, browser-local evidence statuses and notes, and personal review export. The supplied JSON was analyzed without redistributing its operational commands. Download the standalone HTML to run without Pages.

### Graph Studio V3

The graph now includes expandable domain clusters, a spring-relaxed network, draggable nodes, synchronized optional floating motion, minimap, fullscreen and layout reset. Six selected nodes feature additional source-checked technical explanations and knowledge checks. The default network and each of the six domain layouts passed numerical checks for non-overlapping node boxes and valid coordinates; JavaScript syntax also passed. The new `scripts/check_graph.cjs` is included in the documentation workflow. Workflow execution and real-browser interaction are not yet verified. The 56-node graph remains an educational concept network, not a live attack path or exploitability engine.
