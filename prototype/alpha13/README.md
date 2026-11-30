# Aevoria — Alpha 13 · Wild Combat

Built from Alpha 12 (7143501). All 15 Kin lines, maps, portraits, Padpire traits and Chronicle 01 are retained. Open index.html locally with a browser; no server required.

## Combat
- Wild Kin remain passive until attacked; attacks depend on role. Tanks use close area strikes, fighters use close targeted strikes, ranged/support/controllers use ground-targeted ranged attacks. Padpire alternates Heavy Slam with Heavy Flow, healing 60% of actual damage dealt up to 8% max HP per hit.
- Orange/red circles show exact committed danger zones, with a countdown. Positions do not track the Kin after cast starts. Move Kin or Recall to dodge; collision and line of sight still matter. Only the companion receives damage.
- The Chronicle guardian is the first boss prototype. It alternates Echo Burst and Aevra Pulse, with faster and stronger casts at 50% HP. Boss cannot be Bonded or farmed for additional rewards.
- Basic hits contribute 8 Stagger points, active hits 22. At 100, the enemy's attack is interrupted and it cannot act for 2 seconds, followed by 5 seconds of immunity. No extra damage multiplier. Existing Silence rules remain.
- Save schema v11 is unchanged, with a new alpha13 local storage namespace and read fallback to Alpha 12 and older keys. Combat is transient on reload, as before.

## QA
Run `node test-all.cjs` (13 suites). Real browser/mobile playtesting is still required. Values are preliminary and art remains temporary. See QA-DEVICE.md for inherited device checks. Check circle placement, dodge with both starters, Stagger, both boss phases and Alpha 12 migration on device.
