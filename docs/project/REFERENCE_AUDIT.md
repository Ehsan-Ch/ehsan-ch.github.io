# Reference and asset audit

The source is pinned to `11c963f81368bd925559458ea228c65bb4b2f3ac`. All 153 Git blob hashes in its tree matched the recovered archive. The deployed HTML identifies `index-W04TJUjF.js` and `index-xjAQEXTB.css`. Source and deployment commits are tracked separately. [Pinned source](https://github.com/AmnaKhan1323/Portfolio/tree/11c963f81368bd925559458ea228c65bb4b2f3ac) · [Deployed reference](https://amnakhan1323.github.io/Portfolio/)

## Layout and interactions

The source uses React 18, Vite 5, TypeScript, Tailwind, Framer Motion, React Three Fiber, Drei, Three.js r161, react-parallax-tilt and react-vertical-timeline-component. Poppins is the body font. `src/App.tsx` mounts the navbar and hero, About, Experience, Tech, Works, Achievements, Contact and its star canvas, then the footer. The feedback/testimonial component exists in the source tree and is omitted from the mounted section list. [App composition](https://github.com/AmnaKhan1323/Portfolio/blob/11c963f81368bd925559458ea228c65bb4b2f3ac/src/App.tsx)

| Element | Implementation in the pinned source |
|---|---|
| Hero | One viewport high, centered cover background. Copy starts at 120 CSS px. Its centered container is at most 1280 px wide, with 64 px internal side padding from 640 px and 24 px below. The guide dot is 20 px, its stripe is 4 px and the gap to copy is 20 px. |
| Type | Poppins 900. Hero 80 px/98 px from 1024 px, 60 px from 640 px, 50 px from 450 px and 40 px below 450 px. Section headlines are 60/50/40/30 px at 768/640/450/base. Introductory copy is 17 px/30 px and at most 768 px wide. |
| Palette | Main `#050816`, panels `#151030`, dark form `#100d25`, timeline `#1d1836`, secondary `#aaa6c3`, accent `#915eff`, button hover `#7a4de0`. Card shadow `0 35px 120px -15px #211e35`. |
| Navigation | Fixed header with 20 px vertical padding and 36 px logo. Transparent on entry, glass after 100 px scroll. Four in-page links plus CV and GitHub. Collapses below 640 px. |
| Hero actions | Rounded links 16 px/700, padding 12×32 px. Social links occupy 40 px circles. The 35×64 px mouse guide animates its dot over 24 px in a 1.5 s loop. |
| Overview | 250 px service cards, at least 280 px high, 20 px radii, 64 px icons. Perspective 800 px, tilt up to 20° on both axes with a violet glare opacity cap of 0.15. |
| Experience | Alternating timeline, centered line at wide sizes, dark cards, 24 px role title, 16 px organisation and 14 px bullet points. |
| Technologies | Each model has a 112×112 px wrapper with its name on hover, a flat-shaded level-1 icosahedron, decal, float speed 1.75, rotation intensity 1 and float intensity 2. |
| Projects | 340 px cards at ≥640 px and full width below. 20 px padding, 230 px-tall image area, 24 px heading, 14 px text and tags, 28 px gap. Shares the overview tilt parameters. |
| Contact | Two columns from 1280 px. Below this, Earth appears above the contact panel. Standalone Earth heights are 350 px, or 550 px from 768 px. The reference submits using its author’s EmailJS configuration. Only Ehsan’s verified endpoints belong in his site. |
| Motion | Sections reveal once at 25% visibility. Section headlines enter from y=−50 in a 1.25 s spring. Standard card reveals animate over 0.75 s, staggered by 0.5 s. Contact slides in from both sides over 1 s after 0.2 s. |

## Camera, lights and materials

| Scene | Configuration |
|---|---|
| Workstation | Perspective FOV 25°, camera `[20,3,5]`, model at `[0,-4.25,-1.5]`, rotation `[-0.01,-0.2,-0.1]`, scale `0.75`. Hemisphere white/black with intensity `0.15`, spot at `[-20,50,10]` with intensity `1`, angle `0.12`, penumbra `1` and 1024 px shadow map. Point light intensity `1` at the origin. On-demand drawing, DPR 1–2. The source omits the entire hero canvas at viewport widths ≤500 px. |
| Earth | FOV 45°, near `0.1`, far `200`, camera `[-4,3,6]`, model at the origin with scale `2.5`. Orbit automatically rotates. Both primary scenes disable pan and zoom and fix polar angle to π/2. OrbitControls applies the equatorial constraint on initialization. |
| Stars | 1,667 points in a radius-1.2 sphere with color `#f272c8`, transparency and depth writes off. Camera `[0,0,1]`, group rotated π/4. X and Y rotations decrease by delta/10 and delta/15 per frame. CSS particles also appear behind Experience, Works and Achievements. |

[Workstation](https://github.com/AmnaKhan1323/Portfolio/blob/11c963f81368bd925559458ea228c65bb4b2f3ac/src/components/canvas/Computers.tsx) · [Earth](https://github.com/AmnaKhan1323/Portfolio/blob/11c963f81368bd925559458ea228c65bb4b2f3ac/src/components/canvas/Earth.tsx) · [Motion](https://github.com/AmnaKhan1323/Portfolio/blob/11c963f81368bd925559458ea228c65bb4b2f3ac/src/utils/motion.ts)

## Asset inventory and substitutions

| Reference material | Treatment |
|---|---|
| Application source | The MIT notice names Liron Abutbul. The adaptation credits the reference repository and retains that notice. |
| Gaming Desktop PC | The supplied artist notice and embedded glTF metadata identify Yolala1232 and CC BY 4.0. All 51 source image payloads were replaced with original procedural surface artwork. The screen depicts an illustrative exponential smoothing function and matching trace. All four compressed geometry streams retain their previous SHA-256 values. The new fallback is a render of the retextured geometry. |
| Stylized planet | The supplied notice and embedded metadata identify cmzw and CC BY 4.0. The output retains the stylized geography/clouds and packs geometry plus two color textures into one GLB. The fallback is a render of this scene. |
| Hero contours, particles and decorative illustrations | Original vectors substitute for the uncredited hero raster and decorative art. |
| Fonts | Locally hosted Fontsource Poppins 5.3.0 uses the distributed OFL 1.1 notice. Other scripts require fallbacks and separate shaping validation. Inter was imported by the reference while Poppins is the global CSS face. |
| Owner-specific content | The reference logo, CV, testimonials, personal links, project screenshots, company logos and EmailJS settings are excluded from Ehsan’s new public assets. His own verified sources determine portfolio content. Existing demos retain their per-project credits. |

The in-app browser returned HTTP 200 on December 2, 2026 and an empty reference document after `Error creating WebGL context.` The independent Chromium/SwiftShader run rendered the reference on all five target viewports. Screenshot comparison and validation of the redesigned site are tracked independently. [Credits](../../NOTICE.md)

## Measured reference geometry

Chromium 158.0.8127.0 at DPR 1 produced the following bounding boxes from the reference, with fonts loaded and the page at scroll position zero. Measurements use CSS pixels.

| Viewport | Heading x, y | Heading width × height | Font | Nav height | Hero model |
|---|---:|---:|---:|---:|---|
| 1920 × 1080 | 424, 128 | 831 × 98 | 80 | 76 | Visible |
| 1440 × 900 | 184, 128 | 831 × 98 | 80 | 76 | Visible |
| 1280 × 720 | 104, 128 | 831 × 98 | 80 | 76 | Visible |
| 768 × 1024 | 104, 128 | 600 × 90 | 60 | 88 | Visible |
| 390 × 844 | 64, 128 | 302 × 120 | 40 | 76 | Omitted by the reference breakpoint |

All five viewport documents fit their horizontal bounds. The project’s own extended localizations and portfolio sections still need separate overflow and visual comparisons.

The repeat capture at 2026-12-04T12:21:54.289109+00:00 used Chromium 158.0.8127.0, SwiftShader, DPR 1 and the executor’s HTTPS trust store. The browser received 83 verified-origin assets, including 75 Git blobs matched to the published Pages commit `8ec9d284c8a2e968f037a02ae605a706ea30a4e6`. All font checks passed and no page or console error was recorded. The scroll indicator was held at its first frame while the screenshots were taken. The numeric results are in `reference-metrics.json`, the deployment evidence is in `source-verification.json`, and each full-size capture has a recorded SHA-256. The compact sheets and records are in [evidence/reference](evidence/reference/). `reference-contact-sheet.webp` provides a compact index.

The local r161 meshoptimizer decoder read every compressed stream in both rebuilt model files. The 86,270-triangle workstation has 51 embedded images and the 47,352-triangle planet has two. All primitive indices were within their vertex buffers. The detailed records are `asset-validation.json` and `texture-verification.json`.
