# Aevoria — Alpha 01 | Core Loop

Checkpoint CP008 — 2026-11-29. Gameplay-first prototype, independent of the sprite-production branches. This is a technical sandbox, not a public release or an approved art master.

## Run locally (no game server or online services)
- Extract the ZIP, open the extracted folder, and open `index.html` in a modern browser.
- Recommended if local-file storage is unavailable: from this folder run `python -m http.server 8080 --bind 127.0.0.1`, then open `http://127.0.0.1:8080/`. This serves static local files only; the game requires no backend, accounts, internet, npm dependencies, or CDN.
- Save data uses browser localStorage. Use the same browser and origin to resume. File-URL persistence is browser-dependent. No cross-device save synchronization yet.

## Controls and playable loop
Choose Moffi or Peepi. Move with WASD, arrows, virtual joystick, or a ground tap. Tap a wild Kin to lock it (does not attack). Attack / Space commands repeated basic strikes against that target only. Keys 1–3 trigger active skills manually; Recall / R cancels orders; Move Kin then tap ground holds a position. KO a wild Kin, approach it within 2 tiles before its 30-second window expires, then Bond / B. Visit Kinwell to heal, Aevin Mart to buy capture items for 5 coins, and tap a roster entry to swap. Save and resume offline.

## Implemented
- Test map with basic collision, village services, meadow and three wild encounters; 8-direction player movement, active Kin following, position command and leash.
- Moffi and Peepi initial kits (8 skills total); level-based stats, physical/magical damage, aspect modifiers, critical strikes, skill cooldown, windup, slow and guard; simple telegraphed wild attacks. Explicit basic-attack repeat, not automatic hunting or skill casting.
- XP and coin reward, provisional level progression up to 20, capture, roster up to six, shared swap cooldown, individual HP, healing and Mart. Cairnib and Kettli have only a temporary neutral basic attack.
- Versioned saves with validation and one last-valid backup; captured encounter IDs, owned roster, HP, level, XP, location and currency persist. Transient combat state and noncaptured wild encounters reset on reload. Captured spawn slots remain empty in this tiny sandbox. Save recovery is not yet a full transactional or anti-exploit system.

## Data / art
`catalog.js` contains a deliberately small snapshot of the CP005–007 design data, not a second canonical game database. `core.js` contains the simulation; `game.js` is the rendering/input adapter. Trainer assets are the seven normalized Female V4 direction drafts already produced in CP007.1 (64x96 lossless WebP); SW temporarily uses S, no mirrored ponytail. Moffi, Peepi, Cairnib and Kettli images are small cropped portrait markers from the existing owner-approved concept boards, **not** directional/animated Kin sprites. Buildings/terrain are placeholder canvas graphics. All of these should be replaceable without changing combat data or saved species IDs. No extra AI generation or paid service was used for this checkpoint.

## QA
`node test.cjs` — 75 automated checks passed in Node, including both starter paths, movement/collision, target lock without attacking, explicit attack, KO and Bond gates, item consumption, no double capture, XP/coins, swap, heal, Mart, manual Kin position, pause, save round-trip and recovery. JS syntax checks passed for all JS files. Seven trainer WebPs decoded pixel-identically to their source PNGs. Browser test **blocked**: the current sandbox's Chromium policy denied file and loopback HTTP navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`). No browser/mobile/manual gameplay pass claimed. No release or deployment.

## Temporary scope decisions / known limits
Canvas view is fixed rather than a scrolling world camera; Trainer is not damageable; steering is direct collision-based, no pathfinding; Bond always succeeds if eligibility conditions pass (not final capture probability or animation). No finalized capture VFX, NPC interactions, Kinwell storage, day/night clock, evolutions, Mastery, boss systems, multiplayer, audio, production animation or native mobile build yet. Numbers remain playtest candidates. Assets and internal names remain subject to art and IP review. Placeholder visual quality is no longer a blocker for gameplay implementation.

## Next checkpoint (CP009)
1. Claude/Codex run this exact prototype on Windows and landscape mobile, check input, layout, attack responsiveness and save recovery. Fix runtime defects first.
2. Implement a real tilemap, camera, obstacle routing, scene transitions, world clock and village interactions; then Kinwell storage and save migration.
3. Keep art loading separate from simulation; use best available temporary art. Preserve existing Modular Trainer / Sprite Studio work; replace asset packs later after approval, not stable game IDs. No merge into main without owner approval.
