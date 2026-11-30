# Aevoria — Alpha 14 · Expedition (prototype)

Builds on Alpha 13 without modifying it. Open index.html locally in a browser.

- After Chronicle 01, Alpha Cairnib (Lv8, 1.3× wild HP, 30% basic Bond) appears in southeastern Frontier meadow. After KO, 30s to Bond; encounter returns after 180 simulation seconds. Captured Alpha retains provenance and starting Lv8, but has exactly the normal species' progression and stat ceiling.
- River Warden is a wild Siltleap boss (Lv12, 2.4× HP), two phases; faster/15% stronger at 50% HP. Cannot Bond. Defeat grants 128 XP, 35 coins, one Warden Core; 300s respawn.
- Materials: regular wild KOs grant one region material (meadow Aevra Fiber, river River Shard), Alpha grants two Fiber. Interact with the Fiber bush in the meadow or Shard vein on the riverbank to collect two units, 60s cooldown. Cap 999 per item. Warden Core is a future crafting material, no current recipe.
- Bag has explicit Aevin/Aevin Plus selection. At Aevin Mart, craft Plus from 3 Fiber + 2 Shard. Plus adds 15 percentage points to Bond (cap 95%, retains 100% first regular recruitment). Rare Padpire remains 35% basic, 50% Plus; Alpha 30%/45%. A failed roll consumes exactly the selected item. No auto-switch.
- Save v12 stores bag, cooldowns and Alpha provenance. Alpha13/12 v11 and older keys remain untouched on migration. World time changes, pause and reload do not advance expedition cooldowns. Combat/KO windows remain transient. Boss and Alpha use provisional existing portraits. No permanent power bonus for Alpha.

Run node test-all.cjs after checkout; real device playtest pending. Values, names and artwork are provisional.