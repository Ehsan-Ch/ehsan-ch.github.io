# Verification record

2026-12-02 (Copenhagen). The cloned production tree was clean. GitHub returned a single target branch (main). The two candidate CV PDFs have identical SHA-256 checksums. The first public inventory contained 67 owned repositories. No new UI or release checks had run at initialization.

## Inventory recovery

`node --check content.js` succeeds after restoring two missing delimiters in the existing 66-record list. The structured archive matches 67 unique numeric IDs against the three public API pages. All 603 existing/owner-site editorial fields (67 projects × summary, finding and limitation × 3 languages) are populated. Six curated flags survived extraction. The existing public CV is withheld from the new build pending the owner's distribution choice.

December 3, 2026. node --test tests/sync.test.mjs passed 6/6. npm run content:validate checked 67 owned public repositories and 100 required language identities. npm run projects:sync (candidate only) matched all 67 IDs and fields. npm run i18n:validate confirmed 340/340 current fields against the previous source revision for English, Persian, Danish and Spanish. The selected international CV will change the profile field set.

December 4 recovery. Validated the international CV source, five roles and 14 selected IDs, and passed six sync and coverage tests, content validation and TypeScript. English, Persian and Danish cover 365 current fields. The 100-locale registry is present. Static output and browser behavior are separate unverified checks at this point.
