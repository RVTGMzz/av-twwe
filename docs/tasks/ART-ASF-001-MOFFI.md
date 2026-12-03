# ART-ASF-001 — Agent Sprite Forge pilot: Moffi

Status: PLANNED / blocked in the current ChatGPT runtime; no generated sprite yet.
Date: 2026-12-03.
Branch: `experiment/sprite-forge-moffi`, isolated from gameplay. Base: `6c57646d1cc92ba97effa7aea2bddb98befb871f`.
Upstream: https://github.com/0x0funky/agent-sprite-forge pinned at `539cdd6646ffd77355a2a2c9ce2fe78326561489` (MIT code/docs; generated media rights depend on provider).
Purpose: evaluate an actual ASF image → pixel master → direction/animation → QA pipeline on one original Aevoria Kin, not create a new game or replace existing art.

## Inputs (verified repository paths)
- `docs/starter-duo.md`: approved visual direction; Moffi is petite, cream-white, fluffy, pale-blue accents, expressive round eyes, blue neckerchief with Aevoria emblem. Preserve identity and proportions.
- `assets/concepts/starter-duo-concept-02.webp`: concept reference board; extract Moffi only, check against approved direction.
- `prototype/alpha17/assets/kin_0001.webp` (blob d862bd57644ca2ba4cced1d5d77676cd62ec4991): existing temporary Moffi portrait. Inspected visually: round fluffy white/cream creature, blue ears/scarf and feet; warm background. Use as identity reference, NOT approved production sprite or a true pixel-grid style master.
- `docs/art-pipeline.md`, `.agents/skills/create-game-assets/SKILL.md`, `docs/GAMEDEV-SKILLS.md` govern art and QA. Use an original owned style reference; never ship third-party game art.

## Environment and safety
Current chat runtime: Python 3.13.5, Pillow 12.3.0, numpy 2.3.5, git and ffmpeg present; git ls-remote failed with DNS resolution, no codex/agy/grok executable or known media-provider API key found. GitHub connector could read files, not run upstream Python/CLI. No image/video generation was performed. Do not count this checkpoint as QA or a successful install.
Run pilot on the owner's Windows Codex local machine, in an isolated clone/virtualenv. Read upstream SKILL.md and scripts, pin the above revision; avoid automatic updates. Inspect requirements and installer before execution. Use only a route already available with user's authorized quota; do not configure paid API, send private assets, or purchase credits without approval. Keep secrets out of logs and Git.
Example (after review):
```powershell
git clone --filter=blob:none --no-checkout https://github.com/0x0funky/agent-sprite-forge.git
cd agent-sprite-forge
git sparse-checkout set --no-cone "/skills/" "/shared/" "/tools/" "/requirements.txt" "/LICENSE" "/THIRD_PARTY_NOTICES.md"
git checkout --detach 539cdd6646ffd77355a2a2c9ce2fe78326561489
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe tools/install_skills.py --help
.\.venv\Scripts\python.exe skills/generate2dmedia/scripts/forge_doctor.py
.\.venv\Scripts\python.exe skills/generate2dmedia/scripts/route_media.py resolve --kind image
.\.venv\Scripts\python.exe skills/generate2dmedia/scripts/route_media.py resolve --kind video
```
If a suitable route exists, use the upstream files directly or the reviewed project-local installer (all five skill folders together; they call each other). Do not overwrite existing Aevoria skills or install globally without approval. If no route exists, report no-route and optionally test the disclosed codeart2d fallback as a separate technical demo, not a generated-art substitute.

## Pilot stages
1. **Master:** read ASF generate2dsprite and Pixel Looks reference. Produce at most three master takes of Moffi in top-down 3/4 game view, no ground shadow or baked scenery. Use original approved reference, create a candidate style picture, then ask-master/master. Choose one by owner approval. Inspect 1x, enlarged nearest-neighbor preview and ground previews; preserve petite body, cream fur and blue scarf/emblem. Keep natural pixel grid; a 64x64 padded canvas is a trial target (32px tiles, stable feet/root), not a fixed requirement to distort proportions. Store `master.json`/sprite PNG, raw take and route receipt; no final production art until approved.
2. **Directions:** first test S and E on same lattice. Use pixel_look.py ask-view/view (front/side or custom view words). For diagonal angles, test custom --view-words at NE/SE and back N; render all N, NE, E, SE, S, SW, W, NW only after quality review. Mirroring allowed only for genuinely symmetrical details; preserve scarf emblem, accessories and anatomy. Eight directions are a target, not proven ASF capability. Compare root/height across all approved views.
3. **Animation:** start with idle (`pixel_motion.py breath` can work without video after master approval), then walk and attack in one view. If a video route is available, prepare, frames, measure/finish; use one action per clip, original palette/grid; review foot contact, loop seam, timing and attack hit event. If no video route, finish idle only and leave walk/attack pending. Do not count a mirrored idle or frame bob as a completed directional walk. Later hurt, KO, Bond animation. Keep the combat timing and gameplay logic unchanged.
4. **QA/package:** record actual source route, license/provenance, image dimensions, palette counts, alpha levels, frame anchors, frame timing, warning/fail outputs, visual checks. Compare at game size against real Aevoria map. Use PNG masters and lossless WebP derivatives, JSON direction/action/timing/root metadata, nearest-neighbor. Keep review sheet/GIF/HTML viewer. Use ASF export/web metadata as input to a future Canvas adapter; no engine rewrite. Numeric QA alone is not visual acceptance.

## Output isolation
Use new directories under `assets/experiments/sprite-forge/moffi/` or a local ignored scratch folder until user reviews. Do not replace `prototype/alpha17/assets/kin_0001.webp` or update existing production art registry status. If generation succeeds, commit only approved or explicitly marked draft output, task report and source notices; record actual commands and measured results. Do not merge main, alter `feature/core-loop` or art branches, deploy or modify save/gameplay. Resume Alpha 18 independently.

## Acceptance
- One actual original Moffi pixel master from ASF, transparent background, readable at 1x, identity accepted by owner.
- At least two genuine directional views with consistent grid/ground line; eight directions only count when individually inspected.
- One actual idle set with playable timing; walk/attack only count when a real clip/frame set has passed review.
- Show preview files and QA report; report route limitations. No fake output or claim of generation if blocked.

Demo from upstream (NOT Aevoria results): https://github.com/0x0funky/agent-sprite-forge/blob/539cdd6646ffd77355a2a2c9ce2fe78326561489/src/pixel-looks/sets.gif
