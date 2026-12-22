# Ehsan Cheraghi’s engineering portfolio

A static, multilingual portfolio of engineering, machine-learning and analytics work. The redesign is being reviewed in [pull request #1](https://github.com/Ehsan-Ch/ehsan-ch.github.io/pull/1). See [current translation coverage](docs/project/LOCALE_STATUS.json) and the [acceptance matrix](docs/project/TASKS.md) for what has passed.

## Run locally

Use Node.js 24, Git, Python 3 with Pillow, and Poppler (`pdfinfo`). Install dependencies with `npm ci`, build with `npm run build`, then run `npm run dev` and open `http://127.0.0.1:4173/`. GitHub Pages serves the generated `dist/` at the user site root. The static server needs no application runtime in production.

## Content and architecture

Edit verified content under `content/`. GitHub supplies the public repository snapshot under `generated/`. React components under `studio/app/` render each language and project at build time. Vite produces the browser scripts, styles and lazy 3D viewer. Licensed assets and fallbacks are under `studio/media/`. Original evidence and demos remain available under `previews/`, `readmes/`, `hand/` and `credits/`. The contact section uses the verified professional links in `content/profile.json`. The PDF download appears when the owner approves a document in the CV manifest.

The [English and Persian owner guide](CONTENT_UPDATE_GUIDE.md) covers CV replacement, verified profile changes, archive sync, images, featured order, localization and preview. The [field reference](docs/maintenance/SCHEMA.md) explains data ownership and stable identifiers. [NOTICE.md](NOTICE.md) records third-party rights.

## Verification and release

Run `npm run content:validate`, `npm run i18n:validate`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm test`. Install the test browser with `npx --no-install playwright-core install chromium` and run `npm run test:visual`. An existing compatible Chromium executable can be selected with `CHROMIUM_PATH`. Run `npm run test:perf` for fresh-context desktop, mobile and reduced-motion laboratory measurements. The [maintenance verification matrix](docs/maintenance/VERIFICATION.md) maps the eight update scenarios to their tests. Review the [test evidence](docs/project/TEST_REPORT.md) and [reference audit](docs/project/REFERENCE_AUDIT.md). The [release procedure](docs/maintenance/RELEASE.md) covers exact-version approval and rollback.
