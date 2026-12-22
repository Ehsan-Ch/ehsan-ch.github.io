# Design review candidate

The [five viewport captures and live WebGL example](review-contact-sheet.webp) show Ehsan’s portfolio on Chromium at device scale factor 1. The desktop workstation uses the licensed model with replacement textures. The five viewport captures use reduced motion and its still poster. The sixth image uses the rendered workstation. At 390 px the hero follows the reference’s compact layout.

Compare the [reference captures](../reference/reference-contact-sheet.webp) and [measured reference geometry](../reference/reference-metrics.json) at the same viewport. The heading begins at y = 128 CSS px at all five sizes. Its x positions are 424, 184, 104, 104 and 64 CSS px from widest to narrowest. Heading sizes are 80, 80, 80, 60 and 40 px. The shorter name and Ehsan’s longer professional description change the text wrapping. Some historic reference captures show the scene loader.

The [geometry file](geometry-v1.json) records the current review candidate and the allowed one-CSS-pixel measurement tolerance. Content-only CI treats design evidence as protected. Reviewing or replacing a baseline requires a design change and owner approval.

The [performance sample](performance.json) contains the synthetic link settings, browser build, first-content and largest-content paint, layout shift, interaction timing and transfer size for each profile. The site was served over loopback HTTP. Interaction event timing can remain empty for short events. The independent click-to-second-animation-frame measurement is a lab proxy. No visitor telemetry was collected.
