# Aevoria — Curated GameDev agent playbooks

Owner approved integration on the gameplay branch before Alpha 18. These files are reusable development guidance for Codex, Claude Code, and other agents, not code that runs in the game. The upstream project is [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills), pinned to [93d39af1](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/commit/93d39af1870675611f2542b4aa417cd42b2314a0). Do not pull moving upstream main into this project automatically.

## 1. Read the project first
1. Follow AGENTS.md, choose the correct branch and read its current handoff, task scope and decisions. For core-loop, current baseline is Alpha 17 (plain JavaScript, HTML5 Canvas, offline). Keep the existing engine.
2. Route by task using the table below. Load only the most relevant 1–3 skill entrypoints and then their referenced resources as needed. A new concern can load another relevant skill. Avoid installing the upstream engine router or all engines; project-aware selection here replaces that broad routing.
3. Adapt patterns to the existing engine and project, never copy Godot/Unity/etc APIs blindly. Project decisions and the current implementation determine requirements; flag discrepancies instead of silently replacing them.
4. Keep approval and QA boundaries: no unrequested rewrites, external dependencies, paid services, public uploads, store publishing, deployment, or credentials. Read third-party scripts and dependencies before executing them. Run local checks where authorized, record actual results and state what was not verified.

## 2. Task routing
Each name below maps to `.agents/skills/<name>/SKILL.md` and its complete upstream resource folder.

| Task in Aevoria | Load | Apply to this project |
|---|---|---|
| Trainer / Kin / Chroma / tiles / UI art | create-game-assets | Match approved concepts; alpha, frame anchors, 8-direction order, grid, lossless sprite WebP/PNG, nearest-neighbor, manifest, provenance. Generate only with an available authorized image tool; never claim placeholder portraits are final sprites. |
| Combat/progression/equipment/breeding/eggs | rpg + save-systems | Preserve Every Kin Matters, manual Kin combat, KO before Bond, equipment ownership, approved family odds and generation rules; protect versioned saves. |
| Feedback, animation feel, telegraphs | game-feel + game-ui-ux | Hit-stop/feedback must not break controls, simulation time or telegraph readability. Test touch, mouse and controller. |
| Wild Kin and boss/NPC behaviors | game-ai + ai-behavior-trees-utility-ai | Prefer bounded readable states, existing AI behaviors, role, pathing, cooldowns, deterministic QA. Don't replace manual combat with auto farming. |
| Story, NPC relationships and dating | dialogue-systems + game-docs | Conditioned dialogue, consistent names and pronouns, localization IDs, meaningful relationship choices, episodic continuity. |
| Regions/maps/dungeons/nests/loot | level-design + procedural-gen | Seeded encounters, safe traversal, reachable gates, weather/day-night, no unintended soft-locks. Egg acquisition and breeding remain independent. |
| HUD, inventory, touch, Steam Deck | game-ui-ux + input-systems | Readable mobile layout, safe areas, input rebinding/deadzones, accessible focus, no keyboard-only flow. |
| Slowdowns, memory and FPS | performance-optimization | Measure actual browser and target devices before optimization claims; avoid unnecessary frame allocations, profile draw calls and simulation. |
| Sound/music | audio-design | Use original/licensed audio, volume controls and context-sensitive feedback. No unapproved external asset generation. |
| Task spec, design notes, handoff | game-docs | Sync docs to the code and record only actual approvals/tests; avoid replacing branch-specific Aevoria documentation with a generic GDD. |
| Future store build/release preparation | steam-publish | Checklist and packaging review only unless owner explicitly approves publishing; no Steam login or upload as a side effect. |

## 3. Aevoria-specific acceptance gates
- Gameplay: one active Kin; real-time manual commands; no separate player combat skill bar or automatic farming initially. KO before Bond, Aevin is capture item. 12 Aspects, matchup cap ±25%, no absolute immunity. Keep common Kin viable at endgame through investment.
- Family: direct offspring, generation 1 parents, generation 2 nonbreeding, Lv30/50; exact 1/2/3 weights 7899/100/1 out of 8000; no modifiers to litter size. Egg hatching is separate, not a breeding output. Chroma is a cosmetic binary variant; trial 1/512, not a permanent combat boost. Preserve pending job/seed/results through migration.
- Art: approved identity and style guide, 8 directions and pose metadata, frame anchors, lossless production sprite data, alpha/nearest-neighbor, provenance in existing registry. Review native-scale in-game previews; keep production and placeholder statuses separate.
- Save: snapshot IDs and state, no reroll on ordinary reload; legacy backups retained, invalid input rejected, no duplication/loss. Respect browser storage APIs; do not copy filesystem rename examples into localStorage code.
- QA: when local Node is available run `node test-all.cjs` from the active prototype (currently alpha17). Before release run actual browser and target-device tests. Compatibility harness and mock UI results are not native execution or visual QA. Do not assume importing a skill makes old tests pass or assets production-ready.
- Handoff: new implementation checkpoints go on `feature/core-loop`; preserve older prototype folders, update branch handoff/change notes, verify remote commit. No merge to main or deployment without owner approval.

## 4. Available tools and integrity
The complete original `create-game-assets` folder includes `scripts/asset_report.py`, `scripts/build_preview_sheet.py`, `scripts/requirements.txt`, an art direction brief and an asset manifest template. Inspect scripts first. With a local Python environment and Pillow, use the upstream instructions to check dimensions/alpha/palette and build a preview contact sheet; choose per-asset constraints from Aevoria's actual manifest. Do not install or execute blindly. The game-docs and steam-publish scripts are also present but not executed by this import.
- Codex: open/clone the gameplay branch and use the project-local `.agents/skills/` directory. Example: ask for the next egg system using rpg, procedural-gen and save-systems, with Aevoria docs first. Verify discovery in the actual agent session.
- Claude Code: `CLAUDE.md` imports AGENTS.md and directs explicit reading of the same canonical folders. No duplicate symlinks or separate native Claude installation here.
- ChatGPT with repo access: explicitly fetch the selected files and references from GitHub when working on Aevoria. This repo copy does not install ChatGPT account-level Skills.

## 5. Provenance and maintenance
License: Apache-2.0. [LICENSE](../third_party/gamedev-agent-skills/LICENSE), [NOTICE](../third_party/gamedev-agent-skills/NOTICE), [manifest](../third_party/gamedev-agent-skills/manifest.json). Import contains 15 selected skills, 52 original skill files plus LICENSE and NOTICE. Preserve the manifest for reproducible updates and keep original file modes/bytes. Every imported original file was compared with its upstream Git blob SHA; local routing and project notes are separate. This license applies to the imported material, not a blanket relicense of Aevoria.
For updates, review upstream changes, pin a specific revision, verify complete referenced resources and license, and re-check the routing and actual gameplay tests. Do not install automatically from a moving branch. 
