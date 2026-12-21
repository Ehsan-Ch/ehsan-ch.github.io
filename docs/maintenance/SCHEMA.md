# Portfolio content fields

The machine-readable contracts are in `content/schema/`, version 1. The build validates each source before replacing the previous static output.

| Source | Identity and ownership | Editing rules |
| --- | --- | --- |
| `content/profile.json` | Owner profile ID and stable child IDs | Use `experience` for roles, `points` for accomplishments and `education` for qualifications. Preserve the precision of source dates. Optional sections support an empty array. |
| `content/cv/manifest.json` | One visible document per supplied locale, with a visible default | Each entry has `id`, `locale`, `version`, `date`, `path`, `sha256` and `visible`. Use the PDF command to derive the path and checksum. Maximum 8 MiB, readable PDF with at least one page, no encryption. |
| `generated/github-repositories.json` | GitHub numeric ID | Sync controls public URL, name, timestamps, topics, language, forks, stars and state flags. Inventory failure preserves the previous verified snapshot. |
| `content/projects/overrides.json` | Owner-managed object indexed by the same numeric ID | Set a display title, stable slug, category, tags, featured priority, verified summary, findings, limits, media, README or demo. The archive retains all currently public IDs. A new entry starts unfeatured. |
| `content/projects/manual/<id>.json` | Stable lowercase owner-assigned ID | The page uses `m-<id>`. Set title, summary and category. Source, findings, limitations, tags and media are optional. Omit unknown metrics. |
| `content/projects/media/` | Versioned public image | Use a still PNG, JPEG or WebP of at most 4 MiB, 32–5000 pixels per side, at most 16 MP and aspect ratio at most 12:1. Set meaningful alt text and a rights statement. |
| `content/locales/<id>/` | Field keys plus SHA-256 of the UTF-8 English source | Store translated values in `ui.json`, `profile.json` and `project.json`. Every translated field needs a source receipt in `sources.json`. Preserve placeholders and distinguish reviewed translations from genuinely invariant identifiers. |

Example stable keys are `profile.experience.<role-id>.summary` and `project.<numeric-id>.limit`. Current source hashes and namespace counts appear in [the locale status manifest](../project/LOCALE_STATUS.json). Existing Persian/Danish project copy can also be inherited from owner overrides. A current explicit locale entry takes precedence. Rendered dynamic counts and metadata do not change editorial hashes.

Record actual update history in `CHANGELOG.md` with its scoped manifest under `docs/maintenance/updates/`. The generated [content status](CONTENT_STATUS.json) records the current profile revision, snapshot time, public repository count, curated IDs, visible CV checksums and complete locales. A schema change requires an explicit migration with compatibility tests in a design/engineering change.
