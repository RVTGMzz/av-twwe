# Moffi Sprite Lab V3 — grounded idle patch

Owner liked V2 and requested only NE and NW idle to stop floating. V3 delivered as conversation artifacts Moffi_Sprite_Lab_v3.html (SHA256 748d6f05e66ecb3774c96af2fe463779daccf48eb95197b1e81dc32e00a557db), Moffi_Idle_NE_NW_V3.png, Moffi_Sprite_Test_Kit_v3.zip (18,689,202 bytes; SHA256 876c5dc9ef2a60766edd71c390b2679788e380d8215533ae741f1179f0673dab). These files are not uploaded to GitHub. Retrieve the ZIP from the owner. Preserve V2 separately.

## Changes
- Only NE and NW idle: NE frame 1 aligned by one pixel to y=54 ground anchor; NW frame 1 unchanged. Both second frames now compress the upper fur by one pixel instead of translating the entire creature. Lower body from y=33 is identical across frames; bottom opaque pixel y=53 in both directions, both palettes. No gameplay or timing changes.
- 474 of 480 Normal/Chroma frame slots pixel-identical to V2. Six slots changed: NE idle frames 1/2 and NW idle frame 2 in each palette. 240 base slots, 56 action/direction combinations, 64x64, anchor (32,54). New source/fix_idle_grounding.py plus idle-grounding.json and before/after review.
- All other V2 animations and directions preserved exactly.

## QA
Headless Chromium via page.set_content: 56 combinations, KO final hold, playback/restart/step, Chroma, diagonal keyboard movement, mobile viewport overflow, no JS errors. Python pixel compare against V2 and feet/lower-body checks passed. ZIP integrity verified. Physical device, real game integration, final visual approval and upstream Sprite Forge execution not verified. No PixelLab usage. Await owner review before integrating into gameplay.
