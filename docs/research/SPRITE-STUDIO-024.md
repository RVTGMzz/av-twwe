# Checkpoint 024 — restoration and sprite tooling trial

2026-11-29. Working branch: `feature/sprite-studio`, based on technical checkpoint
`0dcc983528f1ebf76067073b775941a468ea11c5`. No merge from game-design or main.
Claude Code remains technical lead; owner remains final art approver.

## Restored state and real checks

- Remote technical branch was exactly checkpoint 023; game-design was exactly
  `2616ca46088158335e1f66c9dfeddd3e1d83368c`. Read AGENTS, CLAUDE, HANDOFF,
  DECISIONS, CHANGELOG, registry, archived agent prompts, art pipeline, tool README
  and ART-003-R01 before implementation.
- Git 2.55.0.windows.4; repository-local `core.longpaths=true`.
- Node 24.22.1; Python 3.12.4. Separate experimental Python environments, no
  replacement of project pipeline. Forge: Pillow 12.3.0 with WebP, NumPy 2.5.5,
  SciPy 1.18.1. Sprite Gen: Pillow 13.0.0 and NumPy 2.5.5.
- Codex CLI 0.171.0-alpha.13.2: `codex login status` reported ChatGPT login.
  More decisively, Sprite Gen generated a real PNG through that login (see below).
- RTX 4070 Laptop, 8188 MiB VRAM (nvidia-smi), 64 GB RAM. WMI's truncated GPU
  AdapterRAM value was not used as VRAM evidence.
- `node tests/aspects.test.mjs`: 156 single + 858 dual cases pass.
- Existing 16 direction masters + 96 walk frames: 112/112 TECH-PASS, halo 0.
  Existing gap scan: 78 candidates, exit 1 (same as checkpoint 023; not a clean pass).
- `separate_layers.py verify-full`: 0 problems, 38,296 added pixels. This command
  also rewrites output atlases/metadata; its generated differences were discarded
  from the fresh clone, then existing production Trainer files were verified
  unchanged against HEAD. Historical handoff's 38,337 count is not the current result.
- Old HANDOFF sections claiming no masters/layers exist are historical, superseded
  by its checkpoint-023 header and actual assets. Old Python38 paths are obsolete.

## Seven source repositories inspected

The pinned commits are in `sprite-studio/upstream-lock.json`. This was a scoped
source/dependency review of entry points, generation routes, credential handling,
installers, network/download and subprocess boundaries, plus selected real tests.
It is not a full security audit, malware certificate, or vulnerability-free claim.
Only the two priority toolchains were installed in experimental environments.

| Source | License | Dependencies / generation | Result and relevant boundaries |
|---|---|---|---|
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | MIT | Python >=3.10, NumPy, Pillow, SciPy; ffmpeg for video | Installed only generate2dsprite + generate2dmedia into a workspace-local skills directory. Doctor works with PYTHONUTF8=1. Its auto route prefers configured API keys and can fall back to codeart: both conflict with this trial's restrictions, so generation used explicit host image_gen instead. No codeart installed. Pixel-look processor really ran but returned 61x126 / 48 colors, unsuitable for direct V4 import. 29 selected upstream pixel tests pass. |
| [Sprite Gen](https://github.com/aldegad/sprite-gen) | Apache-2.0 | Python >=3.11, Pillow >=13,<14, NumPy >=2.2.6,<3; ffmpeg/img2webp/RIFE only for video | Editable install in a separate venv. CLI/help/workflow and 47-color palette extraction ran. **Real Codex image generation succeeded**; explicit provider codex, native alpha, facing-fix none, fallback ask. 33 workflow tests pass. Provider reads the current run's rollout to extract image bytes; keep sessions/logs local. Never use pixel-draw for Aevoria characters. |
| [Pixel Studio](https://github.com/alanfrigo/pixel-studio) | MIT | Node >=24; Next/React/Zod; Python worker Pillow 13 | API-provider UI/worker, not an independent model. Provider HTTP code checks allowed host, refuses redirects, limits response bytes/time. No demonstrated ChatGPT OAuth reuse in inspected provider paths. Not installed or exercised. |
| [ComfyUI text-to-sprite MCP](https://github.com/Noamcelermajer/comfyui-text-to-sprite-mcp) | MIT tool code | ComfyUI >=0.45, PyTorch/CUDA, FLUX.2 Klein 4B + encoder/VAE/LoRA/background-removal models | Doctor ran: tier 8, ComfyUI absent, model files absent, guide explicitly unmeasured. Default turnaround mirrors western views: must set mirror=false for this character. Setup can clone nodes/install requirements; downloader checks file size but inspected downloader has no SHA verification. No automatic setup/model downloads executed. Model catalog licenses are upstream declarations, not independently certified here. |
| [Puretty Sprites](https://github.com/Lowkey333/puretty-sprites) | MIT toolkit, third-party notices apply | Python httpx, mcp[cli]>=2, NumPy, Pillow, dotenv; LibreSprite, optional Krita/Blender/ComfyUI | Editor/processing/MCP integration, not its own image model. Scripts and workflows can launch local applications and submit ComfyUI jobs. Bundled/editor binaries were not executed. Avoid procedural drawing tools under D016/D021. Not installed. |
| [PixelDoll](https://github.com/Shilo/PixelDoll) | MIT | Node 24/npm11, Svelte/Vite/TS, PixelLab REST v2 | Promising paper-doll tool after direction approval. Requires own PixelLab key; not a free image model. Top-down 8 defaults to mirrors; Unique 8 required. Optional remembered key is localStorage; agent-dev server has a local key endpoint. GitHub tarball/git dependencies also require trust review before install. Not installed/called. |
| [PixelLab Pip](https://github.com/Shilo/pixellab-pip) | MIT | Markdown skills + Python helpers; PixelLab MCP/API | Workflow helper, no included image model. Download helper restricts HTTPS hosts, validates redirects and image bytes and caps downloads at 32 MiB. PixelLab access/credits still required; no service registration or token use. Not installed. |

Repository licenses cover the tools, not automatic rights/terms for every generated
image, model weight or third-party binary. No paid API, subscription purchase or
new service signup was used. The current ChatGPT/Codex account was used for images.
ffmpeg, img2webp and Grok CLI were not found on PATH; irrelevant to this still-image
gate, but video pipelines are not ready. No animation claim is made.

## ComfyUI suitability

The inspected repo lists an 8 GB tier, at most two takes and Klein rather than the
large Qwen edit model. This machine is a plausible local trial target with offload;
performance, memory headroom and quality remain **unverified**. The upstream guide
estimates around 25 GB disk / 18 GB downloads for default models. We did not install
that stack while a real account-backed image route was available. Do not equate a
doctor's hardware estimate with a successful generation. Full report is archived.

## V4 source verification and selection

Read README and manifest on the pinned game-design commit. Eight real VP8L files,
seven directions + SE alternative, identical 47-color opaque palette, hard alpha,
64x96, feet y93; alpha bounds heights 87–91. No SW. Originals remain on game-design
and in local ignored reference scratch; **they were not re-committed on this branch**
because all eight fail current check_master (halo counts E1/N1/NE3/NW5/S7/SE5/SEalt3/W5;
some have isolated samples too). `source-v4-qa.json` preserves the complete failures.
No cleanup was applied to these immutable references and no V3 female was used.

NE visibly puts the ponytail at screen-left instead of the brief's screen-right;
head/body coherence in NE and NW needs review. No automatic mirroring or retouching
was applied. The approved Kin concepts were verified as real blobs on game-design:
`assets/concepts/starter-duo-concept-02.webp` and `kin-atlas-concept-01.webp`.
They remain references for the later Kin workflow, not production sprites.

## Owner feedback — supersedes earlier trial assessments

While this checkpoint was being prepared, the owner identified two fundamental
issues in the displayed lineup:

- W and E ponytail occlusion appears reversed. With the tie on her anatomical
  right (screen-left in front view), W is the far-side view and should conceal
  more of the attachment/tail; E is the near-side view and should expose more.
  Swapping whole W/E images would also swap nose/boot directions and is not a fix.
- NE and SE read as a centrally tied ponytail rather than a consistent side tie.
  The attachment point, not just which side the dangling tail appears on, must
  remain coherent through the rotation. NW and the new SW trials need the same
  geometric review. Tail position alone was inadequate QA.

Codex acknowledged that its positive visual assessment was premature. **The SW
trials and whole direction set are not accepted or production-ready.** Generation
was paused after this feedback. One W hair-only image request was already in
flight when the second feedback arrived; it completed but is not normalized,
promoted or claimed fixed. No E regeneration or further direction generation was
started. Next work must establish hairstyle attachment/occlusion from the approved
appearance and validate it before more outputs, while preserving immutable V4.

## Real image trials and acceptance limit

Four host image_gen calls (including the in-flight W edit) and one Sprite Gen/Codex
CLI generation were performed.
Host trial 01: body/head too narrow. Host trial 02: usable comparison candidate but
still narrower than references. Host trial 03: model faced SE despite SW request,
rejected. Sprite Gen/Codex trial: actual PNG extracted, auth_source codex-login,
one image result, 62.359 s provider elapsed. Driver gpt-6.1-terra; direction checker
gpt-6-sol. These are driver/checker identifiers, not a claimed image-model version.
The 0.84 direction confidence is a model observation, not a geometric guarantee.

Archived CLI trial: `assets/characters/trainer/drafts/female-v4-sw-spritegen/`.
Archived host comparison: `assets/characters/trainer/drafts/female-v4-sw-trial-02/`.
Both contain PNG, true VP8L lossless WebP with pixel-exact roundtrip, 1x/4x lineup
and QA. Each has 64x96, ground y93, pivot (32,94), 89-pixel alpha height, colors
strictly from the exact shared 47-color V4 palette, hard alpha, no isolated samples,
halo 0. One 8-connected opaque component in the primary candidate. They are single
whole generated characters, not procedural drawings, pasted body parts or mirrors.

Raw generations contained soft alpha. Existing art was processed with threshold
128, one aspect-preserving height normalization (rounded width), nearest sampling,
palette snap, isolated sample removal and the existing halo rule without its
full_src synchronization side effect. All normalization parameters and changed
halo coordinates are recorded in qa.json. This operation controls technical
scale; it does **not prove unchanged anatomical proportions**.

Existing check_gaps requires V3 layer labels, which V4 deliberately lacks. Its
detector was reused conservatively over every lower-body pixel (no invented label
maps saved). Primary candidate flags (34,63), a light knee/short-edge highlight;
retained after dark-background inspection. Host comparison flags (26,64), (38,65)
(knee/short edges), (29,84) (boot highlight). Candidate counts are disclosed, not a
zero-candidate pass. No animation, so flicker checks are not applicable.

**Gate stays open.** The primary SW faces down-left with one ponytail/ribbon at
screen-left, but torso/head widths and skirt/leg proportions still need owner
comparison with S/SE/W. Eight-direction art acceptance and runtime are unverified.
Do not promote these drafts, split layers or animate until the owner approves all
eight, and resolve source halo/NE/NW issues in a separate reviewed pass.

## Reproduce safely

Use a Python 3.12 venv with `sprite-studio/requirements-forge.txt` for the unchanged
Aevoria pipeline; use a second venv with `requirements-spritegen.txt` for Sprite Gen
(Pillow 13 is intentionally separated from the existing pipeline). Set
`$env:PYTHONUTF8='1'` for these tools on Windows. No global skills were installed.
Clone the two tools into ignored scratch and check out the exact upstream-lock
commits before installing; do not run an unreviewed newer upstream automatically.

To restore immutable V4 references without merging game-design, fetch origin and
use `git show 2616ca4:assets/characters/trainer/drafts/female-v4/<file>` as binary
bytes through Python subprocess into build/sprite-studio/references/female-v4.
The filenames/blob IDs remain in the upstream manifest. Do not use PowerShell
text redirection for binary images.

Run `prepare_v4_trial.py --raw <real-generation.png> --refs <references-dir>
--out <new-dir>` with the pipeline venv. It refuses existing output directories.
Run check_master with explicit expanded filenames on PowerShell (wildcards passed
as strings do not expand inside the old checker). Never use clean_halo --apply on
drafts via its CLI without accounting for sync_layers, which targets production.

The exact effective CLI prompt and report are archived in agent-prompts and
sprite-studio. No global default provider changes or credentials were saved.
