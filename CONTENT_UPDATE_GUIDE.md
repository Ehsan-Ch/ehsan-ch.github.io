# Updating Ehsan’s portfolio

## Choose the change

| What you want to change | What to provide or edit |
| --- | --- |
| Replace the downloadable CV | An explicitly public, readable PDF and its language. The PDF operation updates the document and its manifest. |
| Update the professional profile | Verified facts from the selected CV and the affected records in `content/profile.json`. Keep role, qualification and accomplishment IDs. |
| Add or refresh GitHub projects | Run the public inventory sync, inspect its candidate, then edit the relevant numeric ID in `content/projects/overrides.json`. |
| Add independent work without a public repository | Copy the [manual project example](docs/maintenance/manual-project.example.json) into `content/projects/manual/` using a unique filename and ID. Include only public evidence you can verify. |
| Change the homepage selection | Set `featured` and `priority` on the intended projects. Smaller priorities appear first. Review all six homepage positions. |
| Replace a project image | Add a versioned still image in `content/projects/media/`. Set `image`, `imageAlt` and `mediaLicense` in the project entry. |

### In GitHub or with an agent

1. Open **Code → Branches**. For a routine update, create a unique `content/<topic>-YYYY-MM-DD` branch from the latest approved release revision. During the initial redesign use its review branch as the base. Open that branch in the file selector.
2. Copy the [change template](docs/maintenance/update-template.json) to `docs/maintenance/updates/<topic>-YYYY-MM-DD.json`. Record the base commit, your requested changes, allowed facts or assets and checks. Date the entry in `CHANGELOG.md`. A candidate PDF with personal details belongs outside this public repository.
3. For text, open the relevant JSON and use the pencil button. To supply an **approved public** image or PDF use **Add file → Upload files** on the content branch. For a PDF, have the agent generate its exact manifest entry and filename first. Edit the existing stable IDs when changing a role, school or project. Add a new ID only for a new entry. The [field guide](docs/maintenance/SCHEMA.md) describes the records.
4. Choose **Compare & pull request** and verify the base and head. Review the semantic diff, source evidence, translation status and desktop/mobile preview. A preview runs locally or uses the review artifact. Publication is a separate decision for an exact reviewed commit and artifact.
5. You can hand these steps to an agent with a request such as “Replace the public English CV PDF only,” “Update my CV and synchronize the verified role and education changes,” “Sync my GitHub projects,” or “Feature these two projects in positions 2 and 4.” Include the file or project IDs. “Continue” resumes the current branch and change manifest.

### Local commands

Use Node.js 24 and npm, Git, Poppler’s `pdfinfo` and Python 3 with Pillow. On Ubuntu, the system packages are `poppler-utils` and `python3-pil`. If Python lives elsewhere, set `PORTFOLIO_PYTHON` to its executable. Run commands from the checkout root.

```sh
npm ci
git status --short --branch
npm run projects:sync
npm run projects:sync -- --apply
```

The first sync writes the candidate under `.work/` and prints additions, removals, renames and updates. Apply it only when the inventory change is in scope. A failed or partial listing preserves the previous snapshot. Featured order, owner descriptions and approved images have separate records.

```sh
npm run content:update-cv -- /outside/the-repo/public-en.pdf --locale en --date 2026-12-21
```

This checks the exact file and prints its checksum and prospective filename. After approval of those bytes for public distribution, add `--approve-public` to the same command on the content branch. The build supplies `/cv.pdf` for the default and `/cv/<locale>.pdf` for each supplied language. Pages without a matching PDF show the actual available language. The current review has no public PDF. To synchronize the profile too, review each proposed fact against the prior record, retain its ID and edit the affected fields. Record uncertain dates or conflicts in the PR before changing them.

```sh
npm run content:validate
npm run i18n:status
npm run i18n:queue -- fa
npm run i18n:validate
npm run content:diff -- --base <approved-base-SHA>
npm run content:policy -- --base <approved-base-SHA>
npm run lint
npm run typecheck
npm run build
npm test
npx --no-install playwright-core install chromium
npm run test:visual
npm run dev
```

Replace the angle-bracketed base with the actual Git hash. Open `http://127.0.0.1:4173/`. For a Persian profile change, also inspect `/fa/`, the changed entry and a project detail on mobile. Check the queue for **each affected locale**. Use only the corresponding English field hash and document the translation review. Interface, profile and project copy have separate namespaces. Repository stars, forks and timestamps are metadata. A complete rebuild regenerates HTML, search data, CV links and metadata without rewriting unrelated translations. Retain the diff, exact revision and test evidence in the change record.

To stage a reviewed translation package from outside the checkout, run `npm run i18n:import -- <locale> /path/to/pack`. It verifies each supplied current source receipt, placeholder and unchanged field. Re-run with `--apply` on the content branch, then regenerate the status and validate the queue.

For publication checks use `npm run i18n:validate -- --strict` and `npm run release:check`. The latter requires a built site and completed acceptance items. An incomplete language is identified in the preview and remains an open release requirement. The [release procedure](docs/maintenance/RELEASE.md) explains approval, artifact retention and recovery.

## راهنمای فارسی

**ابتدا دامنهٔ تغییر را مشخص کنید.** «فقط PDF رزومه را جایگزین کن» فایل دانلودی را عوض می‌کند. اگر می‌خواهید متن سایت هم تغییر کند، بنویسید «رزومهٔ پیوست را با سوابق کاری، مهارت‌ها و تحصیلات سایت همگام کن». برای تغییر ترتیب پروژه‌ها، نام یا شناسهٔ پروژه و جایگاه دلخواه را بدهید.

1. در گیت‌هاب از **Code → Branches** یک شاخه با نامی مانند `content/cv-2026-12-21` از آخرین نسخهٔ تأییدشده بسازید. در دورهٔ بازطراحی، شاخهٔ بازبینی مبناست. الگوی `docs/maintenance/update-template.json` را در `docs/maintenance/updates/` کپی کنید و شناسهٔ نسخهٔ مبنا، تغییر درخواستی و فایل‌های مجاز را بنویسید.
2. برای ویرایش اطلاعات از علامت مداد کنار `content/profile.json` استفاده کنید. نقش‌ها در `experience`، تحصیلات در `education` و مهارت‌ها در `skills` ثبت می‌شوند. هنگام ویرایش هر سابقه، شناسهٔ قبلی آن را نگه دارید. برای سابقهٔ در حال انجام، تاریخ پایان می‌تواند `null` باشد. دستاورد یا مدرک جدید باید منبع قابل تأیید داشته باشد.
3. برای PDF، دستور `content:update-cv` بالا را ابتدا روی فایل خارج از مخزن اجرا کنید تا نسخه، زبان و چک‌سام آن مشخص شود. پس از تأیید صریح انتشار **همان فایل**، گزینهٔ `--approve-public` آن را روی شاخهٔ محتوا ثبت می‌کند. در رابط گیت‌هاب هم فقط نسخهٔ عمومی را از **Add file → Upload files** بارگذاری کنید و نام و مدخل دقیق تولیدشده را در `content/cv/manifest.json` وارد کنید. لینک ثابت رزومهٔ پیش‌فرض `/cv.pdf` است. زبان واقعی PDF در صفحه نمایش داده می‌شود. فایل خصوصی دارای تلفن، نشانی یا مشخصات معرف را بیرون از مخزن عمومی نگه دارید.
4. برای پروژه‌های گیت‌هاب، `npm run projects:sync` ابتدا تغییرات را نشان می‌دهد. بعد از بررسی، `npm run projects:sync -- --apply` نسخهٔ پیشنهادی را ثبت می‌کند. متن معرفی، نتیجه، محدودیت، تصویر و ترتیب نمایش را در `content/projects/overrides.json` و زیر شناسهٔ عددی پروژه ویرایش کنید. برای پروژهٔ مستقل از نمونهٔ `manual-project.example.json` استفاده کنید. گزینهٔ `featured` نمایش در صفحهٔ نخست و عدد کوچک‌تر `priority` جایگاه بالاتر را تعیین می‌کند.
5. برای تصویر، فایل PNG، JPEG یا WebP جدید را در `content/projects/media/` بگذارید. مسیر تصویر، توضیح کوتاه برای کاربران صفحه‌خوان و مجوز استفاده را مشخص کنید. سقف حجم ۴ مِبی‌بایت و حداکثر تعداد پیکسل ۱۶ میلیون است. حدود ابعاد در راهنمای فیلدها آمده است.
6. دستورهای بخش بالا را به‌ترتیب اجرا کنید. `i18n:queue -- fa` کلیدهای فارسیِ تازه، تغییرکرده یا حذف‌شده را نشان می‌دهد. تغییر یک جمله فقط ترجمهٔ همان کلید را نیازمند بررسی می‌کند. در پیش‌نمایش، منو، تجربهٔ کاری، ترتیب پروژه‌ها و لینک رزومه را در رایانه و گوشی بررسی کنید. دستور `npm run dev` پیش‌نمایش محلی را روی پورت ۴۱۷۳ باز می‌کند.
7. در **Compare & pull request** تفاوت‌ها و نتیجهٔ آزمون‌ها را ببینید. نسخهٔ قابل انتشار باید با شناسهٔ کامیت و چک‌سام فایل ساخته‌شده مشخص باشد. برای برگرداندن یک تغییر، در شاخهٔ جداگانه همان کامیت را با `git revert` معکوس کنید، آزمون‌ها را دوباره اجرا کنید و نسخه را برای تأیید بفرستید. جزئیات بازگردانی و زمان نگهداری در `docs/maintenance/RELEASE.md` آمده است.
