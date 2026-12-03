# Aevoria — A World Without End

**Project AV-TWWE | Gameplay prototype Alpha 17 | feature/core-loop**

Original offline, mobile-first creature-taming action RPG. A living fantasy world, real-time companion combat, exploration, social relationships and episodic story expansions.

**Every Kin Matters.** A common companion can remain viable at endgame with more training and investment; rarity offers an early advantage and distinct play styles, not permanent supremacy.

## Resume across machines

Read [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), and the applicable branch handoff before starting work. Gameplay: `feature/core-loop`, [Alpha 17](prototype/alpha17/README.md), [gameplay handoff](docs/HANDOFF-core-loop.md). Separate trainer work: `feature/modular-trainer`, [trainer handoff](docs/HANDOFF.md) and [ART-003-B01](docs/tasks/ART-003-B01.md). Fetch and fast-forward safely; read the latest handoff on the task branch, not just main.

## Agent development workflow

[Game-development skills and routing](docs/GAMEDEV-SKILLS.md): 15 selected, version-pinned cross-engine agent skills under `.agents/skills/`, with original Apache-2.0 license and attribution. These are development guides and QA resources, not game runtime dependencies. Preserve the existing Canvas/JavaScript prototype and Aevoria gameplay rules.

## Project documentation

- [Design baseline](docs/design.md) — gameplay, world, narrative, identity and scope.
- [Combat and balance](docs/balance.md) — manual combat, capture and progression rules.
- [Aspect System 1.0](docs/aspects.md) — approved rules, complete matchup matrix and editable glyphs.
- [Decision log](docs/DECISIONS.md) — approved versus working decisions.
- [Asset registry](docs/ASSET_REGISTRY.json) — storage and review status.
- [Changelog](docs/CHANGELOG.md) — checkpoints.
- [Starter Duo](docs/starter-duo.md), [Brand assets](docs/brand-assets.md), [Art pipeline](docs/art-pipeline.md).
- [Development roadmap](docs/roadmap.md) — prototype gates and repository conventions.

The core-loop branch has a playable offline prototype through Alpha 17 (Chroma Hunter), with a local HTML entry point and automated test sources. Production sprites, real-browser/physical-device QA, and final numerical balance remain pending. All production characters, art, skills, sounds, code and lore must be original or appropriately licensed. The imported agent skills are documentation/tools, not third-party game art.

Repository code name: av-twwe. Public repository: do not commit secrets, personal save files or unlicensed material. No paid infrastructure is required for the initial offline prototype.
