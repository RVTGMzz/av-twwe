# Aevoria — Alpha 17 · Chroma Hunter (prototype)

Based on Alpha 16; previous versions unchanged. Open index.html locally. Chroma (Dị Sắc) replaces the earlier temporary term; not a claim of trademark clearance.

## Chroma
- 1/512 prototype probability per eligible wild spawn cycle and per offspring. Independent of rarity, Alpha, sex, potential and stats. No encounter probability modifiers. Bosses and story projections excluded.
- Wild flag determined from saved family seed + spawn ID + persisted cycle. Normal reload, time skip, leaving/re-entering map, failed Bond and KO window do not reroll. New cycle at actual wild respawn, KO expiry, rare discovery and Alpha cooldown completion. Rare and Alpha availability unchanged. Captured Kin retain exact displayed flag; legacy owned Kin retain their v14 derived flag. Offspring roll independently; parents' variant does not increase probability.
- Distinct hue per species, purple ring and animated diamond motes in world portrait, filtered roster and management portraits, ✦ Chroma labels and owned collection panel. These are prototype recolors, not bespoke sprite sheets. Same stats, abilities, capture rules, progression and equipment. No variant grades.
- v15 save migration renames legacy v14 offspring and achievements and retains pending birth outcome, RNG, gear, inventory and prior keys. Wild cycles and owned flags validated; save immediately on cycle changes. Normal reload cannot change the flag; deliberate editing/rollback of local files is outside protection scope.

## Family and roadmap
Direct breeding (not eggs), 1/2/3 offspring weights 7899/100/1 out of 8000; Lv30/50; generation 2 cannot breed. Independent egg discovery/incubation planned for Alpha 18. See DESIGN-KIN-FAMILY.md. Run node test-all.cjs; real browser/device and dedicated sprite QA pending.