# Owner content and project inventory

## Public baseline

GitHub reported 67 public repositories for Ehsan-Ch (numeric owner ID 247307102) on 2026-12-01 at 23:38 UTC. The owner endpoint returned Ehsan Cheraghi, Copenhagen, Denmark, a machine-learning engineering bio and a LinkedIn profile. The website identified GitHub and LinkedIn as public contact channels. Its contact record has a null email field. The public CV describes freelance professional experience, education and training. The supplied and pre-existing public PDFs have the same SHA-256, `8230ad51973ced7c6c6fd4415ce9ee16fac6610f5cfe0d9c3952bfcf787c50b0`. Both contain personal contact data. The source review did not copy those contact values into profile data. An owner decision controls further distribution of the document.

- [GitHub owner](https://api.github.com/users/Ehsan-Ch)
- [Existing production source at 1cfbc9e](https://github.com/Ehsan-Ch/ehsan-ch.github.io/tree/1cfbc9e5b390368f7377576bac8d2c202c8063f8)
- [Existing site documentation](https://github.com/Ehsan-Ch/ehsan-ch.github.io/blob/1cfbc9e5b390368f7377576bac8d2c202c8063f8/README.md)
- [Existing editorial and translated content](https://github.com/Ehsan-Ch/ehsan-ch.github.io/blob/1cfbc9e5b390368f7377576bac8d2c202c8063f8/content.js)

The public branches API reported only `main`, then at `1cfbc9e5b390368f7377576bac8d2c202c8063f8`. The repository documentation identifies the root of `main` as the Pages source. The public Actions listing identified GitHub's built-in `dynamic/pages/pages-build-deployment` workflow. The anonymous Pages configuration request returned HTTP 404. Treat the owner's documented source as the deployment baseline until the authenticated setting is available.

## Catalog reconciliation

The capture used the public owner endpoint with `type=owner&per_page=30&sort=full_name&direction=asc`. The Link headers identified subsequent pages and the last page. The final page had no next link.

| Page | IDs | Response ETag |
| --- | ---: | --- |
| [1](https://api.github.com/users/Ehsan-Ch/repos?type=owner&per_page=30&page=1&sort=full_name&direction=asc) | 30 | `W/"0e8163512cb53153dc2b56ef0214eef13a6782b847864ee15e73428eb1a8e09c"` |
| [2](https://api.github.com/users/Ehsan-Ch/repos?type=owner&per_page=30&page=2&sort=full_name&direction=asc) | 30 | `W/"172faae7aefc32a36e8314b2bc51f07047949993d7f6c9e8e5544362a08a615f"` |
| [3](https://api.github.com/users/Ehsan-Ch/repos?type=owner&per_page=30&page=3&sort=full_name&direction=asc) | 7 | `W/"9756c51df6a11b4e43430f38e54d2c9cddc65cf4bc1723de2cc3bda8345fc92e"` |

All 67 numeric IDs were distinct, public, owned by the correct account and matched the independent profile count. No fork or archived flags were set. Each of the 66 pre-existing entries had a checked-in README snapshot and the portfolio repository has its own committed README. All 67 were nonempty. The existing 66 slugs mapped one-to-one to current numeric IDs, leaving only the portfolio's own repository, ID `1425496084`. Its three-language editorial record describes the established site. The profile repository and portfolio repository are both discoverable.

`generated/github-repositories.json` contains schema version, owner, capture time, expected count and an array of API-managed records. Each record stores the numeric ID, current name and URL, nullable description/primary language/homepage, topics, star and fork counts, update time and archived/fork/empty flags. Full language byte distributions were outside this initial capture. GitHub's current primary-language field is used as the technical language signal.

`content/projects/overrides.json` owns the titles, legacy slugs, priority, categories, tags, featured flags, presentation mode, project narratives and approved links. Priorities are ascending, starting at one. All 67 entries have source-grounded summaries, findings and limitations in English, Persian and Danish. Six existing featured entries were retained in their original order. Local reports, media and README snapshots use site-root paths, which resolve from every locale and detail route. The robotics hand viewer takes `?project=hand-motion-robot-mirror&lang=en` on the legacy route. The other source data includes 13 local reports, 39 live dashboard links, 24 project images and four project chart collections.

## Verification

- All 66 inherited records were parsed as JSON data without evaluating JavaScript. The pinned source was missing two top-level commas immediately before lines 1090 and 1401. The legacy correction changed exactly those delimiters. `node --check content.js` succeeded after the correction.
- Every legacy local report, image, chart and README snapshot used by an editorial record existed in the sampled source tree. Numeric ID sets were equal across the API snapshot and editorial overrides. All 201 locale/project combinations had a nonempty summary, finding and limitation.
- HTTP GET checks reached all 39 external project previews with an HTML response, and all four external image URLs returned image content. Sources were contacted without credentials. A successful response verifies availability at the time checked. Interactive testing is recorded separately in TEST_REPORT.md.
- Existing categories are `ai`, `data`, `energy`, `robotics` and `tools`. Case-study limits, synthetic data labels and qualifications on measurements are part of the inherited project content.
