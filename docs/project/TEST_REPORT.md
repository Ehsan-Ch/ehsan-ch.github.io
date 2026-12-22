# Verification record

2026-12-02 (Copenhagen). The cloned production tree was clean. GitHub returned a single target branch (main). The two candidate CV PDFs have identical SHA-256 checksums. The first public inventory contained 67 owned repositories. No new UI or release checks had run at initialization.

## Inventory recovery

`node --check content.js` succeeds after restoring two missing delimiters in the existing 66-record list. The structured archive matches 67 unique numeric IDs against the three public API pages. All 603 existing/owner-site editorial fields (67 projects × summary, finding and limitation × 3 languages) are populated. Six curated flags survived extraction. The existing public CV is withheld from the new build pending the owner's distribution choice.

December 3, 2026. node --test tests/sync.test.mjs passed 6/6. npm run content:validate checked 67 owned public repositories and 100 required language identities. npm run projects:sync (candidate only) matched all 67 IDs and fields. npm run i18n:validate confirmed 340/340 current fields against the previous source revision for English, Persian, Danish and Spanish. The selected international CV will change the profile field set.

December 4 recovery. Validated the international CV source, five roles and 14 selected IDs, and passed six sync and coverage tests, content validation and TypeScript. English, Persian and Danish cover 365 current fields. The 100-locale registry is present. Static output and browser behavior are separate unverified checks at this point.

## Runnable review build

`npm run build` generated 7,200 locale routes and 67 public project detail records per language. `npm run lint`, `npm run typecheck`, `npm run content:validate`, `npm run i18n:validate` and nine Node tests passed. Four current editions cover 365 fields each. The reference audit, rights and source evidence are under `docs/project/evidence/reference/`. Both GLBs have validated geometry streams. Chromium exercised search, sorting, pagination, language switching, RTL, saved preferences, keyboard rotation and context loss. The earlier run completed 200 language/viewport cases and three Axe audits with zero findings. Its final unavailable-WebGL assertion timed out. The fixture now also disables the legacy experimental context. The next run will record its outcome.

## Browser confirmation and inventory check

On 5 December, the complete Playwright suite passed against the build now in draft PR #1. Chromium 158.0.8127.0 passed 200 locale/viewport cases, including all 100 homepages and archives at desktop and mobile widths. All five reference-width homepages fit horizontally. The 1920, 1440, 1280, 768 and 390 px measurements had the reference heading origins (424, 184, 104, 104 and 64 px horizontally, all 128 px vertically), font sizes (80, 80, 80, 60 and 40 px) and nav heights (76, 76, 76, 88 and 76 px). The shorter owner heading naturally occupies one line on the phone. There were zero Axe findings on English home, English archive and Persian detail. Theme persistence, search, archive pagination, language switching, direct links, CV entries, keyboard rotation, context loss and WebGL-disabled fallback all passed. These checks cover the tested browser and pages. On 19 December a new candidate inventory returned the same 67 IDs and fields.

## Content update simulation

Five maintenance fixtures passed, and the full Node suite passed 14/14. Two real, synthetic PDFs were parsed with Poppler. A replacement kept `/cv.pdf` stable, an added language had its own link, and a German page indicated the available English CV. Repeating the same update produced no Git changes. A scoped Git revert restored the previous content tree and checksum. Other fixtures covered one-field Persian invalidation, new public and manual projects, retained featured order, long experience entries, empty optional sections, old v1 profiles, omitted artwork, file dimensions and rejected bad data. The six existing sync/coverage tests also exercise API failure, renames, transfers and removals. Visual checks on changed-content fixtures are tracked separately.

## Owner guide and repeat build, 21 December 2026

The English and Persian instructions cover each routine update, the GitHub web editor, preview, publication and rollback. Executable verification checked all 14 npm command names, resolved the guide’s relative links, and validated the manual-project example against the runtime JSON Schema. `npm ci`, `npm run content:validate`, `npm run i18n:validate`, lint, TypeScript and the 7,200-page build passed. `npm audit --json` returned zero reported vulnerabilities at all severities. No private CV was staged.

## Review workflows and path policy, 21 December 2026

`npm test` passed 15/15 with a real Git branch-divergence fixture. The guard accepted permitted changes and deletion, isolated changes on the target branch, and reported a stylesheet, a symlink and an executable file separately. PyYAML parsed the two read-only workflows and dormant production example. All action references are pinned. The new review run must be checked on GitHub independently of these local results.

## Hosted review and Chinese profiles, 21 December 2026

Both the [GitHub push review](https://github.com/Ehsan-Ch/ehsan-ch.github.io/actions/runs/50781167040) and [PR review](https://github.com/Ehsan-Ch/ehsan-ch.github.io/actions/runs/50781174347) passed at `87d3428`. The push job passed all 200 locale/viewport browser cases and retained the reviewed site tar, SHA-256 `630f938abc35cf0f452d2967f8a2c959ce5fc6dea109e95e894b5a769c1c695c`. The trusted content-only policy has a separate real-Git regression fixture. Production activation and publication are separate owner decisions.

The review build was also exercised locally on Chromium 158.0.8127.0. It passed the 200 language/viewport cases, five sizes, keyboard/WebGL checks and all three Axe audits with zero findings. Screens referenced by this run precede the new Chinese profile text.

Both Mandarin profiles now contain 77 current fields, with the original 87 interface entries retained. The candidate importer passed checks for stale receipts, placeholder mismatch, idempotency and preservation of unrelated translations. `npm test` passed 16/16. The site has 2,223 current fields across 36,500 locale/field combinations. These counts describe field coverage, independently of native-speaker review. Public repository synchronization returned zero inventory changes.

## French edition

All 87 interface, 77 profile and 201 project entries have current source receipts. All 67 project details include their verified summary, findings and limitations. A numeric comparison across all 365 fields preserved the values in every one of the 93 English fields containing digits, allowing French decimal and thousands separators. Server rendering passed for the French homepage, archive and all 67 detail pages with the correct language and indexing metadata. `npm run i18n:validate` reported five complete editions and zero stale or obsolete fields. Review was machine-assisted; no native review is recorded.

## Changed-content browser simulation and performance

The [maintenance verification matrix](../maintenance/VERIFICATION.md) covers all eight mandatory scenarios. The changed-content browser suite passed six English, Persian, Mandarin, Hindi and Amharic desktop/tablet/mobile fixtures plus a live 3D case. It exposed a real first-click archive bug: leaving a search field triggered a second DOM reorder during the click. Search input and select changes now update separately. The test clicks the matching card immediately after typing, checks the detail, then returns to the preserved query. Native controls, CSS wrapping, empty sections, synthetic CV bytes, missing-image geometry and reduced-motion changes were exercised. An accessible-name finding on the LinkedIn link was corrected. A full rerun passed the 200 language/viewport cases, all five reference geometry checks and all three Axe audits with zero findings or page errors. See [browser evidence](evidence/design/browser.json).

In loopback HTTP tests under three synthetic network profiles, largest-contentful paint measured 668 ms (desktop), 452 ms (mobile) and 592 ms (reduced motion). Corresponding CLS was 0.0040, 0.0109 and 0.0039. Both mobile and reduced motion loaded zero GLB bytes. These measurements are laboratory samples and the [results](evidence/design/performance.json) identify the browser, transfer sizes, link settings and sample interaction. `npm run lint`, `npm run typecheck`, `npm test` and the static build passed. Owner approval of the [design candidate](evidence/design/README.md) is pending.
