# Aevoria — Kin family design decisions (2026-11-30)

## Approved decisions from the discussion
- Inspired by TLBB: generation 1 parents, same species, opposite sexes; Lv30 and Lv50 breeding milestones (current level cap 60), no lost parents; generation 2 cannot reproduce. Direct live offspring, NOT eggs.
- One to three offspring per breeding; exact distribution 7899 / 8000 single (98.7375%), 100 / 8000 twins (1.25%), 1 / 8000 triplets (0.0125%). Game balance inspired by natural human birth frequency; not a medical claim. No modifiers from rarity, potential, Chroma, items or other bonuses. Determine and persist results at registration; individual genetics roll independently conditional on parents.
- Chroma ONLY; cancel mutation grades I–V. Chroma cosmetic, no stats. Evolution and Chroma independent. Potential, rarity, generation and Alpha separate, with common Kin reaching the same late-game ceiling through investment.
- Achievements: Gia đình nhỏ, Niềm vui nhân đôi, Phép màu Aevoria, Đứa con của ánh sao.

## Implemented Alpha 16 prototype choices
- Kinwell UI nursery, one job 300 active simulation seconds, no fee, locked parents until claim; reserve three places until claim (capture cannot consume those places); all-or-nothing claim. No reroll after normal reload. Stable per-Kin genotype, basic parent-mean potential inheritance, 50% parental trait selection, 1/512 Chroma placeholder. Generic nature/talent/potential metadata only, rare traits retain combat effects. Chroma star label until dedicated palettes/sprites. No dedicated egg feature in Alpha 16.

## Alpha 17 terminology and implementation
- Use Chroma (Dị Sắc) instead of the earlier temporary name throughout current UI and code. Legacy save v14 conversion only. No claim of trademark clearance.
- Chroma flag determined by stable seed, spawn ID and saved encounter cycle; no reroll on map change or normal reload. Copy exact flag upon capture; birth odds unchanged. Palette filters, sparkles, and collection panel are prototype visuals, not final sprite art.

## Next iterations — NOT implemented
- Further art polish: dedicated Chroma palettes per form; optional balanced training-rate/potential and nature/trait effects without raising stat ceiling. No mutation ranks.
- Alpha 18: independent egg system from world discovery/wild nests, quest rewards, boss drops, caves, and events. Eggs hatch into generation-1 Kin; egg-exclusive species possible. Proposed incubation times by rarity, 10/15/25/45 minutes for common/uncommon/rare/eligible legendary, active play not compulsory real-world waiting. Final rates, species lists, nest rules, legendary eligibility, incubation UI to be decided; breeding must never produce eggs.
- Alpha 19: Kin Archive tracks discovered species, forms, Chroma, origin/Alpha and generation as distinct dimensions.

## Compatibility guardrails
- Keep prior Alpha 15 combat, manual commands, KO-before-Bond, Padpire night encounter and Lv32 evolution, equipment and inventory, save migration. Avoid changing design/sprite branches or replacing previous prototype directories.