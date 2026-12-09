# Gameplay branch handoff — Alpha 17 / GameDev workflow checkpoint

## Resume
- Branch: `feature/core-loop`. Last gameplay implementation: `919c4459e4dc9c9a7d19ca9908cd2a8555d9feb4`. This handoff is updated in a later documentation-only commit; inspect actual remote HEAD before work.
- Latest playable prototype: `prototype/alpha17/index.html`. Read its README and DESIGN-KIN-FAMILY.md. Alpha 01–16 directories are historical, not targets for new features.
- Owner approved selective integration of upstream game-development skills before Alpha 18. Read `docs/GAMEDEV-SKILLS.md`, then only the relevant skills. No engine change; the prototype is vanilla JavaScript + HTML5 Canvas, offline. Do not merge main, edit other branches, deploy or spend without explicit approval.

## Verified gameplay state from previous checkpoints
- Alpha 12: Padpire/Maxipire, kin_0025, Lv32 evolution, independent Crumbula, rare night-riverbank spawn, native trait and drain caps retained.
- Alpha 13: role-based wild AI, telegraphs, stagger and two-phase story boss; Alpha 14: expeditions, Alpha Cairnib, River Warden, material bag, Aevin Plus; Alpha 15: per-Kin equipment, shared stock allocation and crafting.
- Alpha 16: generation-1 same-species opposite-sex breeding at Lv30/50, generation-2 cannot breed, live offspring directly, exact litter tickets 7899/100/1 out of 8000, persisted pending result, reserved capacity, milestones/trait/achievement metadata. No breeding eggs.
- Alpha 17: Chroma (Dị Sắc), one cosmetic variant only, trial probability 1/512 per eligible encounter/offspring; wild identity saved by cycle and copied on Bond, cosmetic only, collection panel, migration of completed/pending v14 offspring. Save v15, old keys kept. No new final sprite art. Generic nature/potential/talent metadata is not a combat bonus.
- Prior Alpha 17 checks reported 17/17 suites passing in a JS compatibility harness (UI: DOM/Canvas doubles), including 79 Chroma and 230 UI checks, 24,000 simulation ticks and 480 save roundtrips. The connector workflow did not execute native Node, actual Chromium or physical-device tests. Do not convert these historical checks into a fresh test run claim.

## Workflow integration
- Upstream pinned at `93d39af1870675611f2542b4aa417cd42b2314a0`. Fifteen selected skills under `.agents/skills/`, complete supporting files, original LICENSE/NOTICE and blob manifest in `third_party/gamedev-agent-skills/`. Verified all 54 upstream files against source Git blob SHA and file mode during import. No external scripts installed/executed, no runtime code or prototype files modified.
- Continue branch-local task docs, decision log, changelog and handoff; preserve older prototypes and project-specific gameplay constraints. Native verification: `cd prototype/alpha17` then `node test-all.cjs` (Node 18+). Follow up with real browser and device QA; no device pass yet.

## Next concrete task
Alpha 18: independent Egg Hunter/egg incubation (not kin breeding). Read `prototype/alpha17/DESIGN-KIN-FAMILY.md` and relevant imported guides: procedural-gen, save-systems, rpg; then UI guide as needed. Plan eligible nest/quest/boss/cave/event sources, generation-1 hatch, possible egg-exclusive Kin, deterministic timers and persistent outcomes; distinguish proposals from locked rules. Prevent loss, duplication and reroll via normal reload. Preserve all existing systems and Chroma/breeding odds; use a new prototype directory and save migration. Do not implement unapproved release or engine migration. Art polish and device testing remain separate tasks.

## Art checkpoint — 2026-12-09
- Owner accepted Moffi V5 as approved Kin sprite reference. Exact archive stored in Library /Aevoria/Sprites/Approved/Moffi_Sprite_Test_Kit_v5.zip, SHA256 a0c620b575aeeaf1a5f5d576d3205633552ca4421850ea932434dc89309e0173. Approval on experiment/sprite-forge-moffi commit 0e26764f8393509933e1ebfc38f190d84bd052f7. Binary upload to GitHub and real game integration pending. Do not regenerate approved V5. Asset registry updated.
- Male/female original V3 concept recovered on experiment/trainer-sprite-rebuild (db6627c8fb56ee3b2c83c7a842eb110b855f24fc), task docs/tasks/ART-TRAINER-REBUILD-001.md. New masters and animations pending; preserve modular clothing/hair, 8 directions, asymmetric details. Use separate branch; no gameplay changes in this checkpoint.
