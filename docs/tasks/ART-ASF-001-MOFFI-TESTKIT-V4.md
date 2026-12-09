# Moffi Sprite Lab V4 — replacement rear-diagonal idle poses (2026-12-09)

V3 owner reported that the result looked strange / broken. Inspection showed V3 still used walking-derived stances with an upper-fur compression step; this could read as lifted paws or shape wobble. Exact symptom on owner's device has not been captured. V4 replaces both NE/NW idle poses with newly generated standing-rest poses, rather than manipulating whole-body position or shape.

## Art and playback changes
- 64x64 frames, root (32,54), visible grounded paws. Each direction uses a fixed silhouette and lower body across both frames; final occupied row y=53.
- Frame 1 is held 1800 ms, frame 2 is a 120 ms localized blink (NE 6 pixels, NW 4 pixels). No body translation, scaling or scanline compression. Per-direction duration overrides in moffi.json and viewer supported; external importers must honor them.
- Normal and Chroma both updated. Exactly 8 of 480 V3 slots changed (two idle frames x two directions x two palettes). Other 472 slots unchanged pixel-for-pixel. 240 base slots and 56/56 action/direction combinations maintained.
- New source image and processing script source/replace_diagonal_idle.py. V3 patch archived, not part of V4 rebuild.

## Verification
Python verified 480-slot regression, binary alpha, palette constraints, identical NE/NW frame silhouette and lower body, grounded bottom row and eye-only differences. Headless Chromium via set_content passed all 56 combinations, KO hold, playback, palette switch, mobile viewport, and focused NE/NW duration override + keyboard movement-release-to-idle checks. No JS errors. ZIP integrity verified (58 entries). Physical device, file:// launch, actual game integration, owner visual approval and upstream Sprite Forge execution remain unverified. No PixelLab usage.

## Delivered conversation artifacts (NOT uploaded to GitHub)
- Moffi_Sprite_Lab_v4.html: 1418529 bytes, SHA256 c4a2ded067a52bc3209813a35d8659528020af182ce0a0645d386a61564ff25a
- Moffi_Idle_NE_NW_V4.png: SHA256 76a79124314c41910198e0e4cd2106488f762240152b3ec6ad02342cce54deb3
- Moffi_Sprite_Test_Kit_v4.zip: 19559047 bytes, SHA256 da938f7c1dee78703e8ec6205aecb594e690a1bdc983835c40802c3ea772f451

Retrieve ZIP from owner before integration. Preserve prior V3 separately. Await owner visual review. Do not change gameplay or other branches.
