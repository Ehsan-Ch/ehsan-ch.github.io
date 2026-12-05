# Acceptance matrix

The specification defines each acceptance criterion and the 100 required locales. Verification results and outstanding checks are recorded in TEST_REPORT.md.

| ID | Sections | Depends on | Status | Acceptance | Evidence |
|---|---|---|---|---|---|
| BASE | 1–3, 12 P0, 16 |  | DONE | Pin the target and reference, preserve source history, create the authorized branch and durable specification. | git status -sb; git rev-parse HEAD; cmp the attached brief with PROJECT_SPEC.md |
| AUDIT | 3–4, 9, 12 P0 | BASE | DONE | Record reference rights, assets, source layout, WebGL/mobile behavior and baseline captures at five widths. | REFERENCE_AUDIT.md; NOTICE.md; comparison captures |
| DATA | 5, 10, 17.1–3 | BASE | DONE | Canonical profile, education and contact from verified sources. Identify every public repo by immutable ID and preserve existing content links. | content validation; catalog count; sources |
| SYNC | 5, 11, 17.3 | DATA | DONE | Paginate and validate the public snapshot, distinguish removed/renamed/empty/forked repos, preserve editorial fields, retain last known good on failure. | sync tests and snapshot |
| CONTENT | 17.1, 17.3, 17.5 | DATA | IN_PROGRESS | Validate typed data, assets, manual projects and migration, enforce stable IDs and content-only changes. | validation and maintenance tests |
| CV | 8, 10, 17.2 | CONTENT | IN_PROGRESS | Manifest and stable path for an approved PDF, validation, fallback labels, scoped and reversible updates. | CV tests and owner decision |
| HOME | 4–5, 8–10, 12 P1 | AUDIT, DATA | IN_PROGRESS | Reference-matched English homepage, sections, personal information, appearance control and working contact. | build and visual comparison |
| SCENES | 3–4, 9 | AUDIT | IN_PROGRESS | Reference camera, lights, licensed geometry, pointer/keyboard access, reduced motion, off-screen pause, WebGL fallback. | scene tests and captures |
| ARCHIVE | 5, 8–9, 17.3 | DATA, SYNC | DONE | Curated cards, searchable/sortable/filterable archive, all public repos, stable detail URLs and verified evidence. | catalog and browser checks |
| REGISTRY | 6–7, 17.4 | BASE | DONE | All 100 entries with scripts, display names, alias handling, direction, persistence and keyboard locale picker. | locale tests |
| I18N | 7, 11, 17.4 | REGISTRY, CONTENT | IN_PROGRESS | Per-field hashes, incremental queue, actual fallback labels, invariant identifiers, namespaces and source provenance. | i18n validation; LOCALE_STATUS.json |
| LOCALES | 6–7, 12 P4, 15, 17.4 | I18N, ARCHIVE | IN_PROGRESS | Complete and check every namespace and onsite project summary in all required locales, with honest review levels. | individual locale records and release check |
| SEO | 8, 11, 17.4 | I18N, ARCHIVE | DONE | Generate localized static pages, canonical and reciprocal alternates only for complete pages, sitemap, robots, JSON-LD and 404. | static link/SEO tests |
| CI | 10–11, 17.5–6 | CONTENT | TODO | Review-only CI, least privilege, content-only path guard and approved exact-revision manual production procedure. | workflow review and content policy tests |
| GUIDE | 14, 17.2–7 | CONTENT, SYNC | TODO | Bilingual owner guide, templates, schema, semantic diff and release/rollback procedure. | maintenance simulation and guide command audit |
| SIM | 13, 17.5–7 | CV, SYNC, I18N, CI | TODO | Exercise each of the eight maintenance scenarios, isolation of unrelated translations, data changes, layout and rollback. | TEST_REPORT.md and simulation output |
| VISUAL | 3–4, 9, 13, 17.6 | HOME, SCENES | IN_PROGRESS | Compare five reference viewports, stabilized geometry, actual motion, long text and representative scripts. Keep baseline approval separate. | screenshots and browser report |
| A11Y | 7, 9–10, 13 | HOME, ARCHIVE, I18N | IN_PROGRESS | Responsive and keyboard, all locales at desktop/mobile, assistive markup, font shaping, preference and context loss. | browser and accessibility tests |
| PERF | 9–10, 13 | HOME, SCENES | IN_PROGRESS | Measure load, build weight, security and dependency findings, document environment and constraints. | browser timings and dependency audit |
| RELEASE | 11, 14–16, 17.7 | LOCALES, SEO, CI, GUIDE, SIM, VISUAL, A11Y, PERF | TODO | All required criteria verified; deliver review branch; obtain separate owner authorization for production. | release check, test evidence, review link |
