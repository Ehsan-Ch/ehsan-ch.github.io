# Maintenance verification

These are isolated test fixtures. They use synthetic CVs and project content so they can be repeated without posting personal information or changing production.

| Required change | Evidence and observed result |
| --- | --- |
| A. Replace a PDF and update a profile field | The CV fixture created a valid PDF, replaced it and verified both checksums. The profile fixture changed the introduction and compared its old and new values. |
| B. Discover a new repository and update an existing one | Mocked paginated API responses changed the inventory and numeric metadata. The archive retained the original IDs and added the new public ID. |
| C. Preserve an owner override | The sync and maintenance fixtures retained curated order, project copy, manual project links and unaffected source hashes. |
| D. Rename, remove or make a repository private; simulate an API outage | Sync tests preserved the numeric ID across a rename, required separate confirmation of a disappearance and retained the previous snapshot on rate limits, malformed/incomplete listings and connection errors. |
| E. Refresh one translation | The changed profile introduction invalidated exactly one Persian receipt. Imported values left all unrelated receipts intact. A bad placeholder or stale source hash was rejected before replacement. |
| F. Exercise unusual content | Six browser fixtures rendered an additional long, mixed-script role, empty optional sections, a new featured project and an unavailable image using the same server renderer and production browser bundle. |
| G. Check links, navigation, layout and 3D | The browser fetched and checked the synthetic CV, opened the first matching project directly after typing in the archive and restored the query on Back. Header, brand, model and card geometry remained within 1 CSS px. A separate live scene test exercised keyboard rotation, the planet control and switching to reduced motion after the content update. |
| H. Reject an invalid change and roll back | Invalid PDFs, dates, links, media and out-of-scope paths or Git modes failed validation. A non-production Git revert restored the previous content tree and CV checksum. |

Run `npm run build`, `npm test` and `npm run test:visual` from the checkout. To isolate the changed-content browser cases, use `PORTFOLIO_BROWSER_SCOPE=maintenance EVIDENCE_DIR=.work/maintenance-check npm run test:visual`. The [six-case report](../project/evidence/design/content-regression.json) records the viewports. Production and baseline approval are tracked separately.
