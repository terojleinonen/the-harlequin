# Mercy Harbor Map Rendering Budget

The Atlas is designed to remain deployable as a single GitHub/Vercel repository.

## Current architecture

- One 1600 × 1000 code-native SVG base map: coastline, terrain contours, streets, buildings, docks, labels and material patterns.
- React/HTML markers remain separate from the map image for accessibility and interaction.
- CSS supplies fog, vignette, glow and camera transitions.
- No map SDK, remote tile provider, runtime GIS request or 3D engine is required.

## Asset budgets

| Category | Target |
| --- | ---: |
| Base map SVG | under 100 KB |
| Optional map texture set | under 2 MB total |
| Individual location image | 150–350 KB AVIF/WebP |
| Individual landmark GLB, if later justified | under 1 MB |
| Entire `public/` directory | under 50 MB |
| Production output | comfortably under 250 MB |

## Expansion rules

- Add geographic detail as reusable SVG symbols or paths before adding raster pixels.
- Use AVIF/WebP for photography; reserve PNG for alpha assets that do not compress acceptably as WebP.
- Do not commit source PSD, TIFF, EXR, Blender caches or uncompressed texture masters to the deployment repository.
- A future 3D landmark must use mesh compression and have a static fallback.
- A future tile pyramid must be generated only if the map outgrows the single-scene coordinate system; do not pre-generate thousands of tiles.
- Run a repository and `.next` size check before each release.

## Current measured baseline

- New map SVG: approximately 12 KB.
- Existing `public/`: approximately 13 MB.
- Local production `.next`: approximately 69 MB before the final map CSS rebuild.

These are operational budgets, not claims about any hosting provider's current plan limits. Hosting limits should be rechecked against the chosen provider immediately before deployment.
