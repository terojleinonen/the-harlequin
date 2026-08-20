# Grand Meridian 3D pipeline

## Authoritative files

- Blender source: `assets/blender/grand-meridian-v3.blend`
- Browser asset: `public/models/grand-meridian-structural.glb`
- Rebuild script: `scripts/build_grand_meridian_blender.py`
- Runtime: `features/grand-meridian/GrandMeridianModel.tsx`

The `.blend` file is the visual source of truth. Do not hand-edit or regenerate the GLB with the retired JavaScript mass-model generator.

## Required interaction metadata

Every interactive Blender mesh carries custom properties exported as glTF extras:

- `roomId`
- `revealAfter`
- `interactive`
- `impossibleGeometry` for Room 17
- `variant` (`1987` or `2026`) for era-specific geometry
- `detailLevel` (`high`) for geometry the runtime may omit on constrained devices

The runtime requires these stable `roomId` values:

- `auditorium`
- `stage`
- `backstage`
- `dressing-rooms`
- `costume-vault`
- `service-tunnels`
- `mirror-hall`
- `room-17`

Names may become more descriptive, but the IDs must not change without a matching runtime and canon migration.

## Current V3 contents

- Art Deco stepped facade, entrance canopy, sign tower and four-door lobby entrance
- Lobby and ticket booth
- Nine fan-shaped orchestra seating rows
- Balcony, fascia and balcony seating
- Proscenium, stage, divided curtain and fly tower
- Backstage and partitioned dressing wings
- Costume Vault rails and hanging costume silhouettes
- Service tunnel supports
- Mirror Hall with fourteen reflective panels
- Room 17 beyond the official east foundation boundary
- Lobby-to-balcony stairs, brass rails, orchestra aisles and individual seat backs
- Ghost light, chandelier, marquee bulbs, facade fins, urns and brass bands
- Intact 1987 theater details and distinct 2026 fire damage, boards, breaches and collapsed structure
- Nested threshold frames that make the impossible Room 17 transition legible
- Five embedded 128 px material atlases: plaster, aged brass, velvet, char and plywood
- Procedural color variation and subtle Blender bump without external texture dependencies

## Export budget

- GLB target: under 8 MB for production
- Blender source: under 50 MB before external source textures
- Texture maps: WebP/KTX2 in the deployment asset; source textures stay outside `public/`
- Stable default: no baked animation and no embedded camera or lights
- Keep the runtime page functional without network-hosted assets

## Rebuild

Run Blender through the installed Blender workflow wrapper and pass explicit absolute paths for `--output`, `--glb`, and `--preview`. The script validates all required room IDs before save/export and uses `export_extras=True`.

After every export:

1. reopen the `.blend` in Blender background mode;
2. check camera projection, mesh count and required room IDs;
3. run TypeScript and the production build;
4. open `/grand-meridian` and verify the GLB in WebGL;
5. test Episode 1 locks and Episode 5 Room 17 access.

## Next modeling pass

Prioritize authored UV scale and hero-prop closeups over more geometry. If the model is promoted from archive cutaway to a first-person sequence, replace the compact atlases only on camera-critical surfaces and keep the current embedded atlases as the lightweight web fallback.
