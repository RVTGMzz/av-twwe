# Moffi Sprite Lab — draft 01 handoff (2026-12-09)

Owner approved the general look of the generated Moffi draft sheets and requested a playable sprite viewer. Delivered in the ChatGPT conversation as Moffi_Sprite_Lab.html (798999 bytes) and Moffi_Sprite_Test_Kit.zip (15592629 bytes). The files are conversation artifacts, not Git blobs; retrieve the ZIP from the owner before implementation. Do not claim those binaries exist in this repository.

## Pack
- Standalone index.html embeds all atlas PNGs; normal and Chroma, no network dependency. Inspector: eight direction buttons, six animation states, frame step/scrub, play/pause/loop, speed, zoom, alpha checker, grid and anchor. Practice canvas supports WASD/arrows. PNG frame export. Practice backdrop is illustrative, not actual Aevoria map or combat.
- sheets/: 12 PNG sheets (6 states x 2 palettes). moffi.json: cell 64x64, direction order N NE E SE S SW W NW; trial anchor (32,54); frame durations and available directions. Missing cells intentionally transparent. Normal and Chroma masks identical. Max 48 colors, binary alpha. Chroma palette is provisional.
- originals/: generated source sheets, master and original SE PNG/WebP. source/: Python extraction, viewer template, rebuild and test scripts. QA.json, README.txt, review and browser preview images.
- 102 base frame slots: idle 16 (NE/NW derived from walk pose + 1px bob), walk 32 (eight rows; directional visual quality pending), attack 6 SE only, cast 30 E SE S SW W, hurt 12 N E SE S SW W, KO 6 SE only. Bond absent. Do not treat unavailable rows as completed. Chroma recolor not a second independent art set.

## Actual checks
Python validated binary alpha, palette <=48, identical Chroma masks, nonempty frame slots and intentional gaps. Headless Chromium (HTML via page.set_content, because local file navigation was blocked by runtime administrator policy) checked all 48 state/direction combinations, controls, KO last-frame hold, Chroma, keyboard diagonal movement, mobile viewport overflow and no JS errors. Physical Windows/Android test and direct file:// launch not performed. Art consistency, exact angles and final timing require owner review. This artwork was generated with ChatGPT and processed with local Python; upstream Agent Sprite Forge scripts were not executed. No PixelLab usage. No production asset replacement or game integration.

## Next action
Owner opens downloaded HTML and reviews animation readability. Complete missing directions and Bond, improve walk/idle consistency, separate FX as needed, then review native-scale in a real Aevoria sandbox. Use ZIP to restore source sheets and metadata; preserve draft/production separation. Commit only actual reviewed assets and checks on the isolated experiment branch. Keep core-loop/main and existing art branches unchanged.
