# Moffi V5 — approved sprite standard (2026-12-09)

Owner visually approved Moffi V5 ("khá ổn rồi nó vào sprite chuẩn nhé") on 2026-12-09. Freeze V5 as the approved visual and animation reference for Kin sprite production. This is owner visual approval of the reviewed offline Sprite Lab; not a claim of full production runtime integration.

## Canonical asset pack
- Stable Kin ID: kin_0001 (Moffi), visual revision V5.
- Archive: Moffi_Sprite_Test_Kit_v5.zip, 20,226,765 bytes, SHA-256 a0c620b575aeeaf1a5f5d576d3205633552ca4421850ea932434dc89309e0173 (verified against local archive).
- Persistent owner Library: /Aevoria/Sprites/Approved/Moffi_Sprite_Test_Kit_v5.zip. Library upload succeeded. Folder: https://chatgpt.com/library/d/6b190375eac48191979a6ea18acf44dc.
- GitHub stores this manifest and source/approval history. Binary ZIP/atlases are not in GitHub; import exact archive from the owner Library and verify SHA-256 before integration. Container git failed DNS resolution; do not substitute or regenerate approved pixels.
- Viewer: Moffi_Sprite_Lab_v5.html; original V5 archive includes sheets, moffi.json, source images, rebuild scripts, QA, viewer and review previews.

## Approved visual reference and technical baseline
64x64, pivot (32,54), atlas rows in metadata order N NE E SE S SW W NW, 240 base frame slots across 56 action/direction combinations (idle 2, walk 4, attack 6, cast 6, hurt 2, KO 6, Bond 4 per direction); normal and Chroma palette variants (480 slots). Transparent binary alpha, palette <=48, nearest-neighbor. NE/NW idle two genuine standing breathing poses, 520 ms per frame, locked feet; no whole-body floating, no blinking-only replacement. No shape/identity drift. KO holds final grounded pose. Respect per-direction frame durations and source annotations. Earlier derived/mirrored/interpolated slots are still marked; owner approved the V5 visual result, not an assertion of independently drawn frames.

## Verification and next gates
V5 historical QA: Python palette/alpha/anchor and pixel regression, headless Chromium 56/56 combinations, KO/Bond holds, keyboard walk-to-idle, mobile layout. Actual game integration and physical device runtime testing are pending. Keep original assets unchanged until a separate runtime adapter is reviewed; preserve old prototype/save compatibility. No need to change gameplay. Use Moffi V5 as the visual/QA baseline for future Kin; trainer has different proportions and modular clothing requirements, so do not blindly use 64x64 or the Kin direction order for trainer assets.

Next art task: recover approved Trainer Master V3 male/female and prepare new modular trainer sprite masters. See dedicated trainer rebuild branch/task. Do not alter Moffi V5 after approval without owner request.
