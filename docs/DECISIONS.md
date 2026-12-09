# Aevoria — Decision log
Date: 2026-11-25. Status meanings: LOCKED = explicitly approved direction; WORKING = agreed working direction or implementation proposal, not final; OPEN = owner review required. Preserve history when superseding.

| ID | Status | Decision |
|---|---|---|
| D001 | LOCKED | Aevoria — A World Without End; Kin; original IP, English names/skills, not a reskin. |
| D002 | LOCKED | Offline, mobile-first, real-time creature combat, no auto combat initially; player has no separate combat skill bar. |
| D003 | LOCKED | Defeat/KO before capture; distinct non-ball capture artifact. |
| D004 | LOCKED | Every Kin Matters: common Kin weaker initially and need more investment, viable late; legends stronger at acquisition. |
| D005 | LOCKED | 12 Aspect, 1–2 per Kin, Neutral damage only, ±25% cap without stacking, no absolute immunity, independent origin/role/rarity; Resonance deferred. |
| D006 | LOCKED | Continuous world clock with manual adjustment; no mandatory sleep or crafting schedule; dating/social life; episodic expandable story; Vietnam-inspired region later. |
| D007 | LOCKED | Two selectable starter companions, three forms each; chicken physical melee, other magical ranged; approved visual sheet 01, Moffi must stay petite/cute; chicken C2 muscular/comical. |
| D008 | WORKING | Moffi/Mofflu/Moffaire (Gale/Lumen), Peepi/Brooster/Galladius (Ember/Stone); skills and stat curves not final. |
| D009 | WORKING | Aevin artifact, Kinwell healing/storage and Aevin Mart supplies; recognizable signage in each settlement. Logo/art board 02 not formally approved; currency undecided. |
| D010 | WORKING | Aevra/Awakening lore, object-born and folklore-inspired creatures, original whimsical names. Story opening pending. |
| D011 | LOCKED | Modular trainer, reusable skins, 8 directions, ground mount, swim/aquatic, fly, faint, Bond; separate rider and mount. |
| D012 | WORKING | 32px tile, 64px trainer canvas, pose/frame/anchor schema, animation counts; validate before lock. |
| D013 | LOCKED | WebP for light asset storage; lossless for pixel sprites. |
| D014 | LOCKED | Shared GitHub handoff across Claude Code machines and Codex; no chat-history dependency; GitHub Free preference. |
| D015 | OPEN | Engine, brand final artwork, first region, production sprite QA, currency, exact capture/growth numbers. |

## Subsequent gameplay and workflow decisions (core-loop)

| ID | Status | Decision |
|---|---|---|
| D016 | LOCKED | Padpire (kin_0025), Objectborn Rare Tide/Veil Drain Tank, evolves at Lv.32 into Maxipire; keep Crumbula as its own family. See Alpha 12 and subsequent prototype docs. |
| D017 | LOCKED | Kin family: direct live offspring, not eggs; same species, opposite sex, generation-1 parents; milestones Lv.30 and 50; generation 2 cannot reproduce. Exactly 7899/100/1 tickets out of 8000 for one/two/three offspring; no modifiers to litter size; persist result when registering. |
| D018 | LOCKED | Egg discovery and incubation are independent of breeding; eggs hatch generation-1 Kin; preserve a separate egg system and possible egg-exclusive species. Sources and exact incubation rules are future working design, not implemented. |
| D019 | LOCKED | Only one cosmetic alternate-color variant; no mutation grades and no combat power bonus. |
| D020 | WORKING | Use Chroma (Dị Sắc) as the working name, replacing prior terminology in the current UI; 1/512 prototype odds, palette filters pending production sprite art; name clearance and final odds not claimed. |
| D021 | LOCKED | Owner approved importing a curated subset of upstream gamedev agent skills to the Aevoria repo, without changing the game engine or gameplay. The 15 selected guides supplement project-specific rules; preserve upstream license/provenance and scope. See docs/GAMEDEV-SKILLS.md. |

Sources: docs/design.md, balance.md, aspects.md, starter-duo.md, brand-assets.md, art-pipeline.md and owner design conversation. Matchup table and icons are baseline for testing; do not claim gameplay balanced before playtest.

## Art approvals — 2026-12-09
- LOCKED: Moffi V5 is the approved Kin sprite/animation visual reference (owner acceptance in Sprite Lab; actual gameplay integration and device QA remain pending). Use the exact archived pack registered in ASSET_REGISTRY.json; keep grounded breathing in NE/NW.
- WORKING: Rebuild both player trainers from the recovered approved Trainer Master V3 designs, using Moffi V5 quality/QA workflow while retaining taller trainer scale, distinct asymmetrical features and modular skin/layer system. See isolated trainer rebuild task; new visual approval pending.
