# Moffi Sprite Lab V5 — breathing rear-diagonal idle (2026-12-09)

Owner clarified that V4 blinking-only idle is not desired: standing breathing is required, and the change must appear in the complete Sprite Lab, not just a sample sheet.

## Changes
- Replaced only the two NE and two NW idle cells in each of the Normal and Chroma atlases using newly generated paired rest/inhale drawings. Shared scale per pair, foot registration, fixed lower rows from y=48, palette stabilization; no whole-body bob or upper-fur compression. Both frames have 520 ms durations; continuous loop 1040 ms.
- Preserved 472/480 V4 palette/frame slots exactly. 240 base slots, 8 directions, 7 actions and 56 combinations. Same 64x64 cell/anchor (32,54). All other animations unchanged.
- Full standalone offline HTML regenerated from updated sheets/metadata, rather than a standalone art sample. New source/breathing_diagonal_idle.py, original pose sheet, actual-frame GIF and review PNG in the ZIP.

## Verification
Python pixel regression compared all 480 Normal/Chroma slots; only the 8 intended slots changed. Feet are identical across both frames and bottom occupied row is y=53; actual silhouettes differ in the upper/middle body. Binary alpha, <=48 colors, matching Normal/Chroma alpha. Headless Chromium via page.set_content passed all 56 combinations, KO and Bond final holds, controls, diagonal movement, mobile overflow, both NE/NW 520ms timing and walk-to-idle release. No JS errors. ZIP integrity passed (61 entries). Visual approval on owner's device, file:// launch, real game integration and upstream Sprite Forge execution remain pending.

## Delivered conversation artifacts (not uploaded to GitHub)
- Moffi_Sprite_Lab_v5.html: 1428825 bytes; SHA256 0fcfa9207117674a379f34b2a5b330d04b26371ed4f985e4bcad08c1c0e767b3
- Moffi_Idle_NE_NW_V5.gif: 29848 bytes; SHA256 d2df121d1f938ec3bb03d52f6f2eaed068608a3e89fa989ea2c0c64e347f8ec3
- Moffi_Sprite_Test_Kit_v5.zip: 20226765 bytes; SHA256 a0c620b575aeeaf1a5f5d576d3205633552ca4421850ea932434dc89309e0173

Retain V4 and earlier drafts separately. Retrieve V5 ZIP from owner before further art work or integration. Await visual approval; do not change gameplay branch, main, or production sprite registry. No PixelLab credits used.
