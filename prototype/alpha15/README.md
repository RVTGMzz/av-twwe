# Aevoria — Alpha 15 · Kin Equipment (prototype)

Based on Alpha 14; previous prototype unchanged. Open index.html locally. All prior maps, Kin, expedition content and progression retained.

## Equipment
Three slots per Kin (attack, defense, accessory), two items each. Crafted stock is shared but each copy can be assigned to only one Kin, including Sanctuary. Change or remove equipment at Kinwell outside combat. No level/species/rarity restriction and no changes to stat ceiling. Effects only apply to active companion.

- Fracture Fang: +4 basic / +8 active Stagger points; respects immunity.
- Surge Fang: +8% active damaging skill power.
- Reed Mantle: 8% damage reduction; Warden Shell: 15% reduction when current HP <=40%. One defense item only; applied after guard and before shields.
- Pulse Charm: active cooldown duration -8%; windup and recovery unchanged.
- Siphon Charm: active damaging skills without native drain heal 10% actual HP removed, capped at 5% of max HP per activation across all targets. Native drain and its caps/traits unchanged.

Craft gear with Fiber, Shard and coins at Aevin Mart; Surge Fang, Warden Shell and Siphon Charm each require one Warden Core. Mart also sells Fiber (3 coins) and Shard (5 coins), not boss cores. Gear stock cap 99 per type. Equipment UI in Kin management, recipes in bag panel.

Save v13 stores stock and individual loadouts, validates allocation counts and slots and migrates v12/v11 and older saves without overwriting prior keys. Run node test-all.cjs; real device QA pending. Item names and balance provisional.