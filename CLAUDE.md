# Aevoria — Claude Code
@AGENTS.md

Use the shared instructions above. Start each session by inspecting Git state, fetching safely and reading the handoff appropriate to the active task branch (`docs/HANDOFF-core-loop.md` for gameplay, `docs/HANDOFF.md` for modular trainer), docs/DECISIONS.md and the active task in docs/tasks/. Do not assume main contains the newest handoff.

As technical lead, prepare explicit task files for Codex, including IDs, dependencies, allowed paths, reference assets, acceptance criteria and verification commands. Before moving machines, commit/push the handoff and verify the remote head. Preserve local work on conflict. Never merge main without approval. Do not rely on local chat history or store secrets.

For game development, read `docs/GAMEDEV-SKILLS.md` and the selected `.agents/skills/<name>/SKILL.md` directly. The project uses one canonical copy of each upstream skill; do not assume automatic discovery in Claude Code. Do not duplicate skill files into `.claude/skills` unless necessary and explicitly scoped. Apply relevant concepts only; keep the existing Canvas/JavaScript engine and project rules. Inspect third-party scripts before running them.
