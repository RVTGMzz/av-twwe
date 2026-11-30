# Aevoria — Alpha 12 | Rare Kin Update

CP018.1 — continuation of the actual Alpha 11 branch head (a1c41cbaed0f2e95211cd940a31a822e0f09f72b). Alpha01–11 and other branches preserved. New rare family plus Crumbula combat rework, not a new region or production release.

## Run offline
Open index.html in a modern browser. If file-origin storage is isolated, use the same localhost static-server origin or export JSON from Alpha11 and import explicitly via Save JSON. No backend, internet, npm dependency or paid service. See [Alpha11 README](../alpha11/README.md) for previous features, controls and limitations. Run `node test-all.cjs` from this directory (Node 18+) for 12 suites.

## New family
Padpire → Maxipire (kin_0025, f1/f2) is Rare, Objectborn, Tide/Veil, existing tank role. Padpire no wings; Maxipire winged at Lv32 via optional Kinwell form selection. Same mature stat budget as other tank Kin; rarity start 80, Mastery cost 280. One new family, 15 playable families, 60 skills total. Canonical base atlas unchanged; [additive extension](../../data/kin/atlas-extension-padpire.json) records IDs, lineage and design. Runtime catalog is authoritative for prototype skill coefficients. Earlier concept board labels Lv20/Uncommon are obsolete. Two temporary portrait crops; no production directional sprites.

### Encounter
Rare slot on southeast riverbank (36.5,23.5). Night and current scene required. First eligible simulation tick rolls; another roll after 90 eligible simulation seconds following failure. Persist PRNG seed, remaining timer and found state. Clock change, map exit, pause or reload cannot reset the roll. A discovered encounter is available again at night until captured, with engaged/KO visibility protected. Bond after KO uses basic Aevin, 35% including first recruit; failure spends one Aevin. Renewable spawn follows 90 simulation-second capture cooldown, then eligible roll. This is an offline prototype, not server-side anti-cheat.

### Skills
Cotton Slap basic; Heavy Flow physical Veil strike drains 75% of actual damage in f1, 100% in f2, capped at 25% max HP per cast (after trait multiplier). Leak Lock grants 25% max HP shield 5s; Pad Press AoE 30% slow 3s. Manual combat retained.
One persisted Trait per acquired individual: Super Absorb +25% drain, still subject to cap; Leak Proof converts 50% excess heal into shield up to 25% max HP, 5s; Last Protection crossing below 25% HP while alive grants 30% HP shield, 5s, cooldown 60 simulation seconds persisted through save/management. No simultaneous traits, no revival or rarity damage multiplier. Trait choice is derived from persisted encounter seed and new owned ID. Trait names appear in HUD and Kin management.
Form and trait persist with stable ID. No new stats from changing form; only Heavy Flow changes. Earlier general optional form policy retained. Rare form artwork is temporary.

### Crumbula
Retains kin_0006, original vampire toast, Uncommon Veil melee. Crust Bite (basic) and Toast Rush mark normal foes up to three for 8s; Jam Burst consumes own marks for +25% damage per mark, up to 3 hits within radius; Extra Crunch +20% outgoing damage 5s. No drain. Marks and attack boost are transient, not persisted. Existing story projection cannot be marked. No Cakemaw addition or new Origin.

## Save v11
Separate aevoria.alpha12.v11 key and backup; valid v1–v10 migrate without deleting old keys. Rare state, trait and trait cooldown remaining are validated and persisted; older saves receive deterministic initial rare state. Portable JSON format 1 retained. Save export recommended before upgrading. Combat and shield remain transient by existing policy.

## Verification
Tests included: existing suites adapted only where changed catalog, gameplay and save expectations require it; new test-padpire.cjs and UI cases. Execution in JavaScript simulation using repository source and lightweight Node assert/fs/vm compatibility adapters; not a native Node or actual browser/device test. See task/handoff for measured results. No FPS or real art approval. No deployment or main merge. Next: CP019 wild AI/boss telegraphs, stagger and exploration events; device QA remains open.

Actual Alpha12 QA: 12 suites via JavaScript compatibility harness executing fetched repository source: 280 core,1744 living,2872 management,330 Chronicle,298 social,211 polish,185 mocked UI,3174 QA,395 field,4529 kin,787 river,136 Padpire =14941 assertions PASS. 278 routes,24000 simulation ticks,480 stress save roundtrips. Both starters defeat and Bond actual rare encounter with seeded successful discovery; level31/32 gates, form portrait/tooltip, three traits, drain cap, mark burst, legacy save migration and rare cooldown checks. No native Node invocation, actual Chromium or physical device/FPS validation; UI uses DOM/Canvas doubles with a compatibility vm adapter. All 24 device cases pending.
