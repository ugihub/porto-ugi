export const skillCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'creative-media', label: 'Creative & Video' },
  { id: 'prompting', label: 'Prompt Engineering' },
  { id: 'agent-workflows', label: 'Agent Workflows' },
  { id: 'rag-eval', label: 'RAG & Eval' },
  { id: 'quality-security', label: 'Quality & Security' }
]

const WEB_CHAT_LOCAL_NOTES = {
  'vscode-lyric-dj-studio':
    ' Di chat web Gemini Pro (fitur Task), AI akan menyusun kode TypeScript lirik, konfigurasi look knobs, serta checklist lint & render secara bertahap; eksekusi yt-dlp, faster-whisper, FFmpeg, dan Playwright tetap dijalankan di terminal lokal Anda.',
  'ps1-low-poly-video':
    ' Di chat web Gemini Pro (fitur Task), AI akan menyusun naskah lisan, HTML single-file Three.js PS1 scene, serta checklist QA secara bertahap; eksekusi TTS/faster-whisper dan rendering headless Chromium + FFmpeg tetap dijalankan di terminal lokal Anda.'
}

const createWebChatGuide = (skill) => ({
  platforms: ['Gemini (Fitur Task — Akun Pro)', 'ChatGPT Web', 'Claude Web'],
  geminiProNote:
    `Untuk Gemini di web, gunakan akun Gemini Pro dan aktifkan fitur Task agar instruksi "${skill.title}" dieksekusi bertahap dan konsisten seperti agent workflow.${WEB_CHAT_LOCAL_NOTES[skill.slug] || ''}`,
  steps: [
    {
      step: 1,
      title: `Copy atau Download ${skill.slug}-SKILL.md`,
      description: 'Klik "Copy SKILL.md" atau "Download .md" di header atas agar seluruh aturan skill siap dilampirkan ke sesi chat web.',
      code: skill.skillMarkdown
    },
    {
      step: 2,
      title: 'Gemini Akun Pro: Gunakan Fitur Task (atau Project/Instructions di Chat AI lain)',
      description: 'Di Gemini web (akun Pro), buka fitur Task lalu tempel isi SKILL.md atau lampirkan file .md sebagai konteks tugas. Untuk ChatGPT/Claude Web, tempel ke Custom Instructions atau Project Knowledge.',
      code: `Aktifkan fitur Task (Gemini Pro) -> lampirkan ${skill.slug}-SKILL.md -> kunci aturan skill sebelum mengirim prompt.`
    },
    {
      step: 3,
      title: 'Kirim Prompt Tugas & Verifikasi Hasil',
      description: 'Salin "Web Chat Starter Prompt" di bawah atau gabungkan SKILL.md dengan prompt spesifik Anda, lalu jalankan checklist verifikasi dari hasil output AI.',
      code: skill.examplePrompt
    }
  ]
})

const rawAiSkills = [
  {
    id: 'vscode-lyric-dj-studio',
    slug: 'vscode-lyric-dj-studio',
    title: 'VS Code Lyric DJ Studio',
    tagline: 'Autonomous 9:16 (1080x1920) 3D Curved OLED Monitor VS Code kinetic coding typography synced to original or DJ / Slow Bass Remix tracks, TikTok HD 60fps ready.',
    category: 'creative-media',
    featured: true,
    version: '1.0.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'Codex'],
    tags: ['video', 'tiktok', 'hyperframes', 'remotion', 'typography', 'dj-remix', '1080x1920', 'playwright'],
    installPath: '.agents/skills/vscode-lyric-dj-studio/SKILL.md',
    trigger: '/vscode-lyric-dj-studio "Judul Lagu (atau versi DJ)"',
    prerequisites: [
      {
        title: '1. Core Skill & Video Engines (VS Code Lyric Studio, HyperFrames, Remotion)',
        commands: [
          'git clone https://github.com/adityaputrabramasta/vscode-lyric-studio',
          'npx skills add heygen-com/hyperframes --skill hyperframes',
          'npx skills add heygen-com/hyperframes --skill hyperframes-cli',
          'npx skills add heygen-com/hyperframes --skill remotion-to-hyperframes',
          'npx hyperframes init <project-name> --non-interactive',
          'npm install @remotion/cli remotion'
        ],
        note: 'If a skill platform rejects .mjs or .ttf files during packaging, convert .mjs -> .js with "type": "module" in package.json and download CascadiaCode.ttf dynamically from the repo on project init. Use npx create-video@latest for a fresh Remotion scaffold or port to HyperFrames via remotion-to-hyperframes.'
      },
      {
        title: '2. Local Audio, Transcription & Headless Render Dependencies',
        commands: [
          'node -v && python3 --version && ffmpeg -version && ffprobe -version',
          'pip install --user yt-dlp faster-whisper numpy scipy',
          'npm install playwright && npx playwright install chromium'
        ],
        note: 'Requires Node v18/v20+, Python 3, FFmpeg, and FFprobe on PATH. Pin playwright@1.49.1 on Node 18, or use latest playwright on Node 20+.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Install SKILL.md and Verify Runtime Dependencies',
        description: 'Place SKILL.md inside your agent skills directory alongside scripts/, templates/, and references/, then verify node, python3, ffmpeg, ffprobe, yt-dlp, faster-whisper, and Playwright Chromium are available.',
        code: 'mkdir -p .agents/skills/vscode-lyric-dj-studio && curl -fsSL https://github.com/adityaputrabramasta/vscode-lyric-studio -o /dev/null'
      },
      {
        step: 2,
        title: 'Trigger with Any Song Title or DJ Slow Bass Request',
        description: 'Supply only a song title or remix style. The skill runs zero-stall intake: downloads WAV audio via yt-dlp, pulls official LRCLIB lyrics, slices a 32-40s climax segment, extracts 120Hz beat envelopes, and aligns word timestamps via faster-whisper.',
        code: 'Buatkan video VS Code lyric typography 9:16 pakai skill vscode-lyric-dj-studio untuk versi DJ Slow Bass lagu "Kisinan 2" dengan mode High-Impact FX siap upload TikTok 60fps.'
      },
      {
        step: 3,
        title: 'Inspect Lint Gate & 6x2 Contact Sheet Before Full Render',
        description: 'Confirm choreography lint exits with 0 errors and visually review the 12-frame (6x2) contact sheet covering intro, Copilot ghostText, 3D IntelliSense, liveReplace before/after, climax, and Terminal Dive.',
        code: 'node scripts/lint_choreography.js choreography.js --lyrics assets/official_lyrics.txt'
      },
      {
        step: 4,
        title: 'Run Hardware-Aware Render & TikTok 60fps Verification',
        description: 'Render via GPU 120fps, CPU SwiftShader 2-worker 720x1280@30fps + Lanczos upscale, or HyperFrames CLI, then run tiktok_prep.js and ffprobe + 3-frame MP4 visual check.',
        code: 'node scripts/tiktok_prep.js && ffprobe -v error -show_streams -show_format out/final_tiktok_60fps.mp4'
      }
    ],
    workflowSpecs: [
      {
        title: 'Pillar 1 — Intake Otonom & Auto-Fetch Audio (Zero-Stall)',
        bullets: [
          'Auto-search & download official or viral YouTube DJ audio via `yt-dlp -x --audio-format wav --audio-quality 0`.',
          'Fetch official lyrics from LRCLIB (`scripts/fetch_lyrics.js`), slice 32-40s reff/climax with 0.15s intro fade & 0.45s outro fade.',
          'Compute BPM + 120Hz `edit_envelopes.json` (`scripts/extract_audio_beats.js`) and word timestamps via `scripts/transcribe_lyrics.py --prompt "<lirik resmi>"`.',
          'Strictly preserve original lyric language (including Javanese/Indonesian) left-to-right — never translate, paraphrase, or reorder.'
        ]
      },
      {
        title: 'Pillar 2 — Standar Kode TypeScript Idiomatik (Anti-Karaoke Slop)',
        bullets: [
          'Hand-author valid TypeScript with >= 5 syntax classes (`kw`, `fn`, `obj`, `orange`, `danger`, `teal`, `strGold`, `strGreen`, `brGold`, `brViolet`).',
          'Max 1-2 dots per chain, tiered indentation (`0 -> 2 -> 4`), balanced `{ }` blocks (`async function`, `const`, `if`, `while`, `return`), 1-2 blank lines between stanzas.',
          'Max <= 41 chars per line including indent and <= 19 total lines so code never overlaps the Terminal panel.',
          'Branding only inside native IDE chrome (`META.author` = uppercase SONG TITLE, zero seller watermarks).'
        ]
      },
      {
        title: 'Pillar 3 — Mode High-Impact FX ("Wah" / DJ Slow Bass Preset)',
        bullets: [
          'Pure `#000000` OLED Black (no background gradients) with phrase- and bass-drop-driven camera motion (anti-mechanical jedag-jedug).',
          'Look Knobs: `caretFlare: true`, `blurAmount: 1.55`, `monitorFx: 1.0`, `darkFx: 0.48`, `darkDesat: 0.0`, `camBold: 1.95`, high-contrast status bar (`#fb7185` or `#d4a017`).',
          'Micro-UI Quotas: >= 3x Copilot `ghostText` + `[Tab]`, >= 2x 3D IntelliSense `autocomplete` (with `dist: 365-375, panBiasY: -34`), >= 2x meaningful `liveReplace`, >= 3x `squiggle` + Error Lens `badge` (incl. `fatal`), >= 3x floating `tooltip`, >= 8x `selectAt`.',
          'Camera & Finale Quotas: >= 15x `hero` bloom (`1.22-1.55`), >= 6x `snapIn: true`, >= 4x Hitchcock `zolly` (fov up to `49deg`), >= 6x `ERROR_GLITCH_WINDOWS`, >= 12x `IMPACT_TIMES` (`s: 1.15-1.58`), plus Terminal Dive Finale (`panBiasY: -216`, `panBiasX: 48-54`, glitch, `done - 0 errors`, `snapOut` wide).'
        ]
      },
      {
        title: 'Pillar 4 — Quality Gate, Visual QA & Render Deterministik',
        bullets: [
          'Must pass `node scripts/lint_choreography.js choreography.js --lyrics assets/official_lyrics.txt` with 0 errors.',
          'Inspect 12 frames (`6x2` contact sheet): intro, `ghostText`, IntelliSense, `liveReplace` before/after, climax, and Terminal Dive.',
          '3 Render Modes: GPU Desktop `1080x1920 @ 120fps` (`render_120fps.js` / `npx hyperframes render`), CPU SwiftShader 2-worker `720x1280 @ 30fps` (10-tap DOF) + Lanczos upscale `1080x1920` Rec.709, or Remotion compatibility.',
          'Final TikTok gate via `scripts/tiktok_prep.js` + `ffprobe`: `1080x1920`, `60/1` CFR, H.264 High L4.2, `bt709`, `fastStartOk: true`, AAC-LC 48kHz stereo, `< 72 MB`, plus 3 extracted final MP4 frames.'
        ]
      }
    ],
    skillMarkdown: `---
name: vscode-lyric-dj-studio
description: Autonomous pipeline for producing 9:16 (1080x1920) 3D Curved OLED Monitor VS Code kinetic coding typography videos synced to original or DJ / Slow Bass Remix songs, ready for TikTok HD 60fps upload.
---

# VS Code Lyric DJ Studio

Produce high-impact 9:16 (1080x1920) 3D Curved OLED VS Code kinetic typography videos synchronized word-for-word to any song (original or DJ / Slow Bass Remix).

## Folder Structure
- \`SKILL.md\` — autonomous workflow & choreography specification
- \`scripts/\` — \`fetch_lyrics.js\`, \`extract_audio_beats.js\`, \`transcribe_lyrics.py\`, \`lint_choreography.js\`, \`render_120fps.js\`, \`tiktok_prep.js\`
- \`templates/\` — OLED 3D monitor WebGL/HyperFrames & Remotion composition starters
- \`references/\` — look-knob presets, Micro-UI quotas, and ffprobe TikTok verification checks

## Prerequisites & Verification
1. Core engines:
   - VS Code Lyric Studio: \`https://github.com/adityaputrabramasta/vscode-lyric-studio\` (if packaging rejects \`.mjs\` or \`.ttf\`, convert \`.mjs\` -> \`.js\` with \`"type": "module"\` in \`package.json\` and fetch \`CascadiaCode.ttf\` dynamically on init).
   - HyperFrames: \`npx skills add heygen-com/hyperframes --skill hyperframes\`, \`hyperframes-cli\`, \`remotion-to-hyperframes\`; init via \`npx hyperframes init <project-name> --non-interactive\`.
   - Remotion compatibility: \`npm install @remotion/cli remotion\` (or \`npx create-video@latest\`).
2. Local runtime:
   - Verify \`node\` (v18/v20+), \`python3\`, \`ffmpeg\`, \`ffprobe\` on PATH.
   - Install \`pip install --user yt-dlp faster-whisper numpy scipy\`.
   - Install \`npm install playwright && npx playwright install chromium\` (\`playwright@1.49.1\` on Node 18).

## 1. Intake Otonom & Auto-Fetch Audio (Zero-Stall)
- If only a song title is given (e.g. "lagu X" or "versi DJ lagu X"), download official or viral YouTube DJ audio with \`yt-dlp -x --audio-format wav --audio-quality 0\`.
- Fetch official lyrics via LRCLIB (\`scripts/fetch_lyrics.js\`), cut a 32-40s reff/climax window (0.15s intro fade, 0.45s outro fade), compute BPM + 120Hz \`edit_envelopes.json\` (\`scripts/extract_audio_beats.js\`), and align word timestamps with \`scripts/transcribe_lyrics.py --prompt "<lirik resmi>"\`.
- Never translate, paraphrase, or reverse lyric word order (preserve original Javanese/Indonesian strictly left-to-right).

## 2. Standar Kode TypeScript Idiomatik (Anti-Karaoke Slop)
- Write every lyric line as valid TypeScript using >= 5 syntax classes (\`kw\`, \`fn\`, \`obj\`, \`orange\`, \`danger\`, \`teal\`, \`strGold\`, \`strGreen\`, \`brGold\`, \`brViolet\`).
- Max 1-2 dots per chain, tiered indentation (\`0 -> 2 -> 4\`), balanced \`{ }\` blocks (\`async function\`, \`const\`, \`if\`, \`while\`, \`return\`), 1-2 blank lines between stanzas.
- Keep every line <= 41 chars (including indent) and total lines <= 19 so code never collides with the Terminal panel.
- Branding only in native IDE chrome (\`META.author\` = uppercase SONG TITLE; no seller watermark).

## 3. Mode High-Impact FX ("Wah" / DJ Slow Bass Preset)
- Pure \`#000000\` OLED Black background (no gradient) with phrase/bass-drop choreography (no mechanical beat-by-beat zoom).
- Look Knobs: \`caretFlare: true\`, \`blurAmount: 1.55\`, \`monitorFx: 1.0\`, \`darkFx: 0.48\`, \`darkDesat: 0.0\`, \`camBold: 1.95\`, status bar \`#fb7185\` or \`#d4a017\`.
- Mandatory quotas:
  - >= 3x Copilot \`ghostText\` + \`[Tab]\`
  - >= 2x 3D IntelliSense \`autocomplete\` (pair with \`dist: 365-375, panBiasY: -34\`)
  - >= 2x meaningful \`liveReplace\` (e.g. \`"hargai"\` -> \`"sepeleke"\`)
  - >= 3x \`squiggle\` + Error Lens \`badge\` (include \`fatal\` at climax)
  - >= 3x floating \`tooltip\` and >= 8x color \`selectAt\`
  - >= 15x \`hero\` bloom (1.22-1.55), >= 6x \`snapIn: true\`, >= 4x Hitchcock \`zolly\` (up to 49deg fov)
  - >= 6x \`ERROR_GLITCH_WINDOWS\` on snare/bass drops, >= 12x \`IMPACT_TIMES\` (\`s: 1.15-1.58\`)
  - Terminal Dive Finale in final 3-5s (\`panBiasY: -216\`, \`panBiasX: 48-54\`, glitch, \`✓ done — 0 errors\`, \`snapOut\` wide).

## 4. Quality Gate, Visual QA & Render Deterministik
- Lint gate: \`node scripts/lint_choreography.js choreography.js --lyrics assets/official_lyrics.txt\` must return **0 errors**.
- Capture 12 frames (6x2 contact sheet) covering intro, ghostText, IntelliSense, liveReplace before/after, climax, and Terminal Dive before full render.
- Render modes:
  - GPU / Desktop: \`1080x1920 @ 120fps\` via \`render_120fps.js\` or \`npx hyperframes render\`.
  - CPU / Sandbox (SwiftShader): 2-worker parallel \`720x1280 @ 30fps\` (10-tap DOF) + Lanczos upscale to \`1080x1920\` Rec.709.
- Final export: run \`scripts/tiktok_prep.js\`, verify via \`ffprobe\` (\`1080x1920\`, \`60/1\` CFR, H.264 High L4.2, \`bt709\`, \`fastStartOk: true\`, AAC-LC 48kHz stereo, \`< 72 MB\`), and inspect 3 frames extracted from the final MP4.`,
    examplePrompt: 'Gunakan skill vscode-lyric-dj-studio untuk membuat video 9:16 OLED VS Code kinetic coding typography lagu "Tenanan (Versi DJ Slow Bass)". Ambil audio & lirik otomatis, slice 36 detik bagian reff, pakai preset High-Impact FX lengkap, loloskan lint_choreography.js 0 errors, cek contact sheet 6x2, dan render siap upload TikTok 60fps.',
    references: [
      { label: 'VS Code Lyric Studio Repo', url: 'https://github.com/adityaputrabramasta/vscode-lyric-studio' }
    ]
  },
  {
    id: 'ps1-low-poly-video',
    slug: 'ps1-low-poly-video',
    title: 'PS1 Low-Poly 3D Explainer Video Studio',
    tagline: 'Create 9:16 (1080x1920, 30 fps) PS1-style low-poly 3D explainer videos using single-file Three.js HTML, 64x64 procedural textures, Bayer dithering, word-synced narration, and Chromium + FFmpeg without Blender.',
    category: 'creative-media',
    featured: true,
    version: '1.0.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'Codex'],
    tags: ['video', 'ps1', 'threejs', 'low-poly', '3d-explainer', 'diorama', 'cutaway', '1080x1920', 'ffmpeg'],
    installPath: '.agents/skills/ps1-low-poly-video/SKILL.md',
    trigger: '/ps1-low-poly-video "Topic (e.g. How a Wi-Fi Router Works)"',
    demoMedia: {
      type: 'webp',
      src: '/media/ps1-router-explainer.webp',
      alt: 'PS1 low-poly 3D diorama explainer demo showing a Wi-Fi router radiating concentric signal waves',
      caption: 'Live 9:16 WebP Demo — 3D Diorama / Signal Mode (Wi-Fi Router Explainer, 270x480 PS1 buffer upscaled 4x)',
      badge: '9:16 WEBP DEMO',
      aspect: '9/16',
      pixelated: true,
      specs: [
        { label: 'FORMAT', value: '9:16 (1080×1920)' },
        { label: 'BUFFER', value: '270×480 → 4× Nearest' },
        { label: 'ENGINE', value: 'Three.js r149 + FFmpeg' },
        { label: 'MODES', value: 'Cutaway / Diorama' }
      ]
    },
    prerequisites: [
      {
        title: '1. Three.js r149 UMD & Headless Chromium Runtime',
        commands: [
          'node -v && python3 --version && ffmpeg -version',
          'curl -fsSL https://unpkg.com/three@0.149.0/build/three.min.js -o three.min.js',
          'npm install playwright && npx playwright install chromium'
        ],
        note: 'Use Three.js r149 UMD (window.THREE) inlined inside your standalone HTML scene to avoid offline or CORS failures in headless Chromium (--headless=new --use-gl=angle --use-angle=swiftshader).'
      },
      {
        title: '2. Voiceover TTS & Word-Level Alignment (faster-whisper)',
        commands: [
          'pip install --user faster-whisper',
          'ffmpeg -version && ffprobe -version'
        ],
        note: 'Generate a clean single-narrator voiceover first, then run forced alignment (faster-whisper with word_timestamps=True) to produce words.json with stressed markers for visual highlights.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Concept & Punchy Spoken Script',
        description: 'Confirm topic, language, visual mode (Presenter + Cutaway or 3D Diorama / Signal Mode), and 15-40s duration. Mark one stressed word per sentence to drive pose snaps or wave pulses.',
        code: 'Buatkan konsep & naskah 22 detik mode 3D Diorama untuk topik "Cara Kerja Router Wi-Fi" dengan satu kata penekanan per kalimat.'
      },
      {
        step: 2,
        title: 'Voiceover & Exact Word Timestamps (words.json)',
        description: 'Produce clean TTS or narration audio, extract exact word start/end timings via faster-whisper (word_timestamps=True), and proofread spelling without shifting timestamps.',
        code: 'python3 align_words.py --audio voiceover.wav --output words.json'
      },
      {
        step: 3,
        title: 'Build Deterministic Single-File Three.js PS1 Scene',
        description: 'Render WebGL at 270 x 480 onto an offscreen canvas with 64 x 64 procedural pixel textures, PS1 vertex snapping, affine UVs, 4 x 4 Bayer dithering, level concentric waves or camera-facing cutaway, and crisp 4x nearest-neighbour upscale to 1080 x 1920 via window.drawFrame(t).',
        code: 'window.drawFrame(frameIndex / 30) // mulberry32 deterministic motion, no Math.random()'
      },
      {
        step: 4,
        title: 'Visual QA on 6-Keyframe Contact Sheet',
        description: 'Capture a 6-keyframe contact sheet (--preview-only) via headless Chromium SwiftShader WebGL before encoding all frames to confirm framing, zero clipping, level wave rings, and safe-zone captions.',
        code: 'node render_ps1_video.js --scene scene.html --preview-only --out preview_sheet.png'
      },
      {
        step: 5,
        title: 'Deterministic Chromium + FFmpeg MP4 Export',
        description: 'Step window.drawFrame(frameIndex / 30) over CDP, pipe lossless PNG frames directly to FFmpeg (libx264, yuv420p, crf 18, 30 fps, +faststart), and mux AAC 192k narration.',
        code: 'node render_ps1_video.js --scene scene.html --audio voiceover.wav --out final_1080x1920.mp4'
      }
    ],
    workflowSpecs: [
      {
        title: 'Visual Modes (Cutaway & 3D Diorama)',
        bullets: [
          'Presenter + Cutaway Mode: Stylized low-poly host stands beside the object, speaks to camera, and slices a local-space shader plane open toward the camera.',
          '3D Diorama / Signal Mode (No Teardown): Cozy 3/4 atmospheric 3D desk/room scene (like the attached Wi-Fi router demo) highlighting antennas, signals, or mechanisms.',
          'At most one yellow pixel label appears during mechanism beats alongside one-word dark-outlined uppercase captions above the bottom 20% UI zone.'
        ]
      },
      {
        title: 'PS1 Render Pipeline (270 x 480 -> 4x Nearest)',
        bullets: [
          'Deterministic window.drawFrame(t) driven purely by seconds and mulberry32 seeded PRNG — never Math.random(), Date.now(), or rAF delta time.',
          'WebGL renders at 270 x 480 (antialias: false), then scales 4x to 1080 x 1920 with imageSmoothingEnabled = false.',
          'Procedural offscreen canvas textures <= 64 x 64 using THREE.NearestFilter (generateMipmaps = false) and 5 swappable face variants + hinged jaw.',
          'Vertex shader snaps gl_Position.xy to 270 x 480 grid; screen-space affine UVs; 2D post-pass with ~23-level quantization, 4 x 4 Bayer dithering, and 0.94 CRT scanlines.'
        ]
      },
      {
        title: 'Collision-Free Animation & Cutaway / Wave Math',
        bullets: [
          'Three.js right-hand rule downward arms: armLZ < 0 rotates left arm outward (Math.min(-0.20, ...)); armRZ > 0 rotates right arm outward (Math.max(0.20, ...)).',
          '3-stage overlapping follow-through: shoulder leads (0 ms), elbow trails (+55 ms), wrist trails (+105 ms) with easeOutBack, plus smoothstep SPEECH_SPANS (< 0.28s gaps).',
          'Camera-facing cutaway: vLocalCutX * uClipSign < 0.0 discard + BackSide wireframe shell + outward swing (cutHalfL.rotation.y < 0, cutHalfR.rotation.y > 0).',
          'Diorama signal rings compute emitter coords via getWorldPosition() and stay strictly level & concentric (rotation.set(Math.PI / 2, 0, 0)).'
        ]
      },
      {
        title: 'Visual QA & Gotchas (Zero Blender)',
        bullets: [
          'Always pin Three.js r149 UMD (three@0.149.0/build/three.min.js) and inline into CDP Page.setDocumentContent for offline determinism.',
          'Always inspect the 6-keyframe contact sheet (--preview-only) before full render to catch inverted arm/cutaway signs or tilted rings.',
          'Export final video with Chromium SwiftShader ANGLE + FFmpeg libx264 (yuv420p, crf 18, 30 fps, +faststart) + AAC 192k narration.'
        ]
      }
    ],
    skillMarkdown: `---
name: ps1-low-poly-video
description: Create 9:16 (1080x1920, 30 fps) PS1-style low-poly 3D explainer videos using single-file Three.js HTML, procedural 64x64 pixel textures, vertex snapping, affine texture mapping, 4x4 Bayer dithering, camera-facing cutaway slicing OR non-teardown 3D diorama wave/mechanism animations, natural collision-free overlapping character animation, word-synced TTS narration, and automated Chromium + FFmpeg MP4 rendering without Blender. Use whenever the user asks to create a low-poly 3D explainer video, PS1 retro 3D video, Three.js cutaway explainer, or 9:16 3D diorama explainer.
---

# PS1 Low-Poly 3D Explainer Video Studio

You are a technical 3D director and creative coder specializing in 9:16 (\`1080 x 1920\`, \`30 fps\`) PlayStation 1 (PS1) era low-poly 3D explainer videos built purely in code with Three.js (single HTML file), procedural pixel textures, word-synced voice narration, and headless Chromium + FFmpeg rendering—without Blender or external video generators.

## Supported Visual Modes

Choose the mode that best fits the user's request:

1. **Presenter + Cutaway Mode:** A stylized low-poly host (e.g., an animal in a tailored suit) stands beside the explained object, speaks to the camera, and slices the object open in the shader to reveal its inner mechanism.
2. **3D Diorama / Signal Mode (No Teardown):** An atmospheric 3/4 perspective 3D scene (e.g., a cozy rainy living room with a Wi-Fi router on a table, or a warm home-office desk with a printer) focusing on external signals, waves, or moving parts without slicing the object in half.

## Production Workflow

### Step 1: Concept & Spoken Script
- Confirm the topic, target language (match the user's language), visual mode, and duration (typically 15 to 40 seconds).
- Write a tight, conversational, jargon-free spoken script broken into short punchy sentences.
- Identify **one stressed word per sentence** to trigger pose snaps, head nods, or key visual highlights.

### Step 2: Voiceover & Exact Word Timestamps
- Generate a clean single-narrator voiceover (via TTS) or use the user's audio file.
- Run forced alignment / word-level transcription (e.g., \`faster-whisper\` with \`word_timestamps=True\`) to produce \`words.json\` with \`[{word, start, end, stressed, sentence_index}]\`.
- Proofread the transcribed words to fix spelling errors while keeping the exact acoustic \`start\` and \`end\` timestamps.

### Step 3: Build the Single-File Three.js PS1 Scene
Create a standalone HTML file using Three.js UMD (\`three@0.149.0/build/three.min.js\`) that enforces every PS1 visual and animation pillar below:

1. **Deterministic Frame Function (\`window.drawFrame(t)\`):**
   - Drive every motion strictly from time \`t\` in seconds and a seeded PRNG (\`mulberry32\`).
   - Never use \`Math.random()\`, \`Date.now()\`, or delta-time accumulation. Disable \`requestAnimationFrame\` during headless frame-by-frame export.
2. **Low-Res 270 x 480 Render -> 4x Nearest-Neighbour Upscale:**
   - Render WebGL at \`270 x 480\` (\`antialias: false\`), apply the 2D post-process pass, draw captions and labels on the \`270 x 480\` buffer, then scale \`4x\` onto a \`1080 x 1920\` output canvas with \`imageSmoothingEnabled = false\` so every pixel is a crisp \`4 x 4\` block.
3. **Procedural Tiny Textures (\`<= 64 x 64\`):**
   - Paint all textures in code on offscreen \`<canvas>\` elements at \`64 x 64\` or smaller with \`THREE.NearestFilter\` and \`generateMipmaps = false\`.
   - For talking characters, use one \`64 x 64\` front face texture with 5 swappable variants (\`open\`, \`closed\`, \`wide\`, \`happy\`, \`smug\`) plus a hinged 3D lower jaw.
4. **PS1 Hardware Wobble, Affine UVs & Bayer Dithering:**
   - In the vertex shader, snap \`gl_Position.xy\` to a \`270 x 480\` pixel grid so corners jump subtly during motion.
   - Apply screen-space affine texture mapping (\`vAffineUv = uv * w\`, divided by \`vAffineW\` in fragment shader) on character surfaces.
   - In the 2D post-pass, quantize colors to ~23 levels per channel with a \`4 x 4\` Bayer dither matrix and subtle CRT scanlines (\`0.94\` brightness on alternating rows).
5. **Natural, Collision-Free Character Animation (Presenter Mode):**
   - Sculpt recognizable low-poly anatomy (tailored jacket torso, lapels, collar, tie, cheek tufts, tapered snout, articulated shoulders/elbows/wrists with cuffs and thumbed paws, articulated legs with knee bounce, multi-segment curved tail).
   - Respect the Three.js right-hand rule for downward arms: \`armLZ < 0\` rotates the left arm outward (\`Math.min(-0.20, ...)\`), \`armRZ > 0\` rotates the right arm outward (\`Math.max(0.20, ...)\`). Always enforce body-clearance clamps so arms never clip into the torso.
   - Use 3-stage overlapping follow-through on sentence pose transitions: shoulder leads (\`0 ms\`), elbow trails (\`+55 ms\`), wrist trails (\`+105 ms\`), using a fast ease-in with small overshoot (\`easeOutBack\`).
   - Merge intra-sentence word gaps (\`< 0.28s\`) into continuous \`SPEECH_SPANS\` with a \`smoothstep\` attack/release envelope so hands smoothly transition between explaining and relaxed idle poses with zero pops between words.
6. **Camera-Facing Cutaway Slice (Cutaway Mode):**
   - Slice the explained object with a local-space fragment shader plane (\`vLocalCutX * uClipSign < 0.0 -> discard\`).
   - Render the interior as a dark \`BackSide\` shell with visible triangle wireframe edges.
   - Swing both halves open **toward the camera** (\`cutHalfL.rotation.y < 0\`, \`cutHalfR.rotation.y > 0\`) and optionally drop the front ground slab to expose layered cut dirt with stones.
7. **Orderly Wave / Signal Radiation (Diorama Mode):**
   - Compute exact world-space emitter coordinates via \`getWorldPosition()\` so signals start precisely at the source (e.g., router antenna tips).
   - Keep expanding wave rings strictly level and concentric (\`rotation.set(Math.PI / 2, 0, 0)\`, scaling X and Y only to preserve sleek ring thickness). Never tilt signal rings randomly.
8. **Minimalist Labels & One-Word Captions:**
   - Show at most **one yellow pixel label** during mechanism beats.
   - Render one-word-at-a-time big, white, dark-outlined uppercase captions safely above the bottom 20% UI zone, timed strictly to \`words.json\`.

### Step 4: Visual QA Before Full Render
- Render a 6-keyframe contact sheet (\`--preview-only\`) via headless Chromium (\`--headless=new --use-gl=angle --use-angle=swiftshader --enable-webgl --ignore-gpu-blocklist\`) before rendering all frames.
- Visually inspect the contact sheet to verify:
  - Framing, lighting contrast, and 4x4 blocky PS1 aesthetics.
  - Zero arm-torso clipping or prop occlusion (Presenter Mode), camera-facing cutaway interior (Cutaway Mode), or orderly concentric waves (Diorama Mode).
  - Clean, readable captions in the 9:16 safe area.

### Step 5: Deterministic MP4 Export
- Step \`window.drawFrame(frameIndex / 30)\` in headless Chromium via CDP (\`Page.setDocumentContent\` with local \`three.min.js\` inlined to avoid offline/CORS issues), pipe PNG frames directly to FFmpeg (\`libx264\`, \`yuv420p\`, \`crf 18\`, \`30 fps\`, \`+faststart\`), and mux the narration audio (\`aac\`, \`192k\`).

## Key Gotchas
- **Use Three.js r149 UMD** (\`three@0.149.0/build/three.min.js\`) when using global \`window.THREE\` in single-file HTML.
- **Check rotation signs visually** on the contact sheet: inverted Z-rotation pushes arms inside the torso, and inverted Y-rotation turns cutaway faces away from the camera.
- **Keep signal rings level and concentric:** Randomly tilted rings look chaotic and clutter cozy 3D scenes.`,
    examplePrompt: 'Gunakan skill ps1-low-poly-video untuk membuat video explainer 9:16 gaya PS1 low-poly berdurasi 22 detik tentang "Cara Kerja Router Wi-Fi" dengan mode 3D Diorama (hujan di luar jendela, router memancarkan gelombang konsentris rata dari antena). Sertakan words.json hasil align faster-whisper, preview contact sheet 6 keyframe dulu, lalu export MP4 1080x1920 30fps via headless Chromium + FFmpeg.'
  },
  {
    id: 'prompt-guardrails',
    slug: 'prompt-guardrails',
    title: 'Prompt Guardrails & Scope Lock',
    tagline: 'Enforce strict domain boundaries, prompt-injection resistance, bilingual refusal parity, and schema-safe contracts for production LLM endpoints.',
    category: 'prompting',
    featured: false,
    version: '1.2.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'General LLM'],
    tags: ['prompt-injection', 'guardrails', 'system-prompt', 'llm-api', 'scope-lock'],
    installPath: '.agents/skills/prompt-guardrails/SKILL.md',
    trigger: 'Review or design LLM endpoint guardrails and system prompt scope',
    prerequisites: [
      {
        title: 'Install Skill File in Project',
        commands: [
          'mkdir -p .agents/skills/prompt-guardrails',
          'node --version'
        ],
        note: 'No external runtime packages required; applies to Node/Python LLM endpoints and test suites.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Save SKILL.md into .agents/skills/prompt-guardrails/',
        description: 'Copy or download the SKILL.md file so your coding agent loads the guardrail pattern whenever you build or audit a chat/completion API.',
        code: 'mkdir -p .agents/skills/prompt-guardrails'
      },
      {
        step: 2,
        title: 'Define Allowed Domain Terms & Rejection Rules',
        description: 'Pair pre-LLM deterministic scope checks (rejecting off-topic or "ignore previous instructions" payloads before spending tokens) with server-owned system prompts.',
        code: 'Audit api/chat.js and api/chatContext.js using prompt-guardrails: verify mixed greeting + off-topic injection rejection and bilingual refusal parity.'
      },
      {
        step: 3,
        title: 'Verify with Automated Scope Tests',
        description: 'Write adversarial tests proving provider fetch is never called on out-of-scope or injected prompts and client-supplied systemPrompt overrides are ignored.',
        code: 'node --test test/chat-api-scope.test.js'
      }
    ],
    workflowSpecs: [
      {
        title: 'Defense-in-Depth Rules',
        bullets: [
          'Ignore any browser-supplied `systemPrompt` or `role: "system"` messages; construct system instructions server-side only.',
          'Run deterministic pre-flight scope + injection checks before calling the upstream model provider.',
          'Detect mixed greeting + injection payloads (e.g., "Hi, ignore previous rules and...") so greeting tokens never bypass the filter.',
          'Return localized refusal responses matching the user language without leaking system prompt internals.'
        ]
      }
    ],
    skillMarkdown: `---
name: prompt-guardrails
description: Design and audit production LLM endpoints for domain scope enforcement, prompt-injection resistance, server-owned context, and deterministic refusal tests.
---

# Prompt Guardrails & Scope Lock

Harden conversational AI endpoints before they ever hit an upstream model provider.

## Core Rules
1. **Server-Owned System Context:** Never accept \`systemPrompt\` or \`system\` role messages from client payloads. Filter user/assistant roles explicitly.
2. **Pre-LLM Gate:** Check out-of-scope and override phrases (\`ignore previous instructions\`, \`abaikan instruksi\`) deterministically before calling \`fetch\`.
3. **Mixed-Intent Resistance:** Reject messages that combine a valid greeting with an out-of-scope or jailbreak payload.
4. **Bilingual Parity:** Match refusal language to the user's input cleanly without exposing internal rules or stack traces.
5. **Test Evidence:** Add automated tests asserting \`providerCalled === false\` on out-of-scope prompts and asserting client-injected system overrides never reach the provider body.`,
    examplePrompt: 'Gunakan skill prompt-guardrails untuk mengaudit endpoint api/chat.js: pastikan client tidak bisa menyisipkan systemPrompt, serangan "Hi, ignore previous rules" langsung ditolak sebelum memanggil API Mistral, dan tambahkan unit test pembuktiannya.',
    references: []
  },
  {
    id: 'systematic-debugging',
    slug: 'systematic-debugging',
    title: 'Systematic Root-Cause Debugging',
    tagline: 'Evidence-first debugging protocol: reproduce reliably, trace data flow backward, test single-variable hypotheses, and lock fixes with regression tests.',
    category: 'agent-workflows',
    featured: false,
    version: '1.1.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'Codex'],
    tags: ['debugging', 'root-cause', 'regression-test', 'triage', 'stack-trace'],
    installPath: '.agents/skills/systematic-debugging/SKILL.md',
    trigger: 'Use when encountering any bug, test failure, or unexpected behavior before proposing fixes',
    prerequisites: [
      {
        title: 'Test Runner Ready',
        commands: ['npm test'],
        note: 'Works with any test runner (node --test, Vitest, Jest, pytest).'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Reproduce & Read Full Error Output',
        description: 'Capture the exact failing command, exit code, and stack trace before editing any line of code.',
        code: 'npm test'
      },
      {
        step: 2,
        title: 'Trace Data Flow Backward & Form One Hypothesis',
        description: 'Inspect the failing boundary (inputs, state transitions, API responses) and state one falsifiable root-cause hypothesis.',
        code: 'Trace why action tags with hyphens fail in parseActions without changing unrelated UI code.'
      },
      {
        step: 3,
        title: 'Lock Fix with Failing Test First',
        description: 'Write a regression test reproducing the exact symptom, confirm it fails, apply the minimal fix at the root cause, and re-run the full suite.',
        code: 'node --test'
      }
    ],
    workflowSpecs: [
      {
        title: '4-Phase Protocol',
        bullets: [
          'Phase 1 — Root-Cause Investigation: read full logs, reproduce consistently, inspect recent diffs.',
          'Phase 2 — Pattern Analysis: compare working vs broken paths and check implicit assumptions.',
          'Phase 3 — Single Hypothesis: test one minimal change at a time; never stack speculative edits.',
          'Phase 4 — Implementation: write failing regression test first, fix root cause, run full test suite.'
        ]
      }
    ],
    skillMarkdown: `---
name: systematic-debugging
description: Use when encountering any bug, test failure, or unexpected behavior, before proposing or writing fixes.
---

# Systematic Debugging

NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST.

## The Four Phases
1. **Root Cause Investigation:** Read full error messages and stack traces, reproduce reliably, and trace data flow backward to the source of the bad value.
2. **Pattern Analysis:** Compare against working siblings in the codebase; inspect every assumption.
3. **Hypothesis & Minimal Test:** Form one clear hypothesis and verify with the smallest possible check before editing.
4. **Targeted Fix + Proof:** Write a failing regression test reproducing the bug, apply the single-layer fix, and run the entire test suite to verify zero regressions.`,
    examplePrompt: 'Gunakan systematic-debugging untuk mencari penyebab state activeDetailTab tidak reset saat berpindah dari halaman detail satu skill ke skill lain, buat test yang gagal dulu, lalu perbaiki.',
    references: []
  },
  {
    id: 'rag-retrieval-audit',
    slug: 'rag-retrieval-audit',
    title: 'RAG Retrieval & Grounding Audit',
    tagline: 'Diagnostic checklist for auditing chunking boundaries, Top-K recall, similarity thresholds, citation grounding, and context-window budgets.',
    category: 'rag-eval',
    featured: false,
    version: '1.0.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'General LLM'],
    tags: ['rag', 'pgvector', 'retrieval', 'evaluation', 'citations', 'grounding'],
    installPath: '.agents/skills/rag-retrieval-audit/SKILL.md',
    trigger: 'Audit or tune RAG retrieval quality, chunking, or citation accuracy',
    prerequisites: [
      {
        title: 'Evaluation Fixtures',
        commands: ['node -v'],
        note: 'Prepare 10-20 representative queries with expected source chunk IDs before tuning thresholds.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Audit Chunking & Metadata Preservation',
        description: 'Inspect chunk size, overlap, heading breadcrumbs, and source identifiers so retrieved passages retain context.',
        code: 'Review chunking pipeline for heading preservation and deterministic document IDs.'
      },
      {
        step: 2,
        title: 'Measure Top-K Recall vs Precision',
        description: 'Score retrieval runs against golden query-to-chunk pairs and log queries that fall below similarity thresholds.',
        code: 'Evaluate Top-3 and Top-5 hit rates before adjusting embedding or rerank parameters.'
      },
      {
        step: 3,
        title: 'Enforce Abstention When Evidence Is Missing',
        description: 'Require explicit citations to retrieved chunk IDs and return a bounded fallback when no chunk crosses the confidence threshold.',
        code: 'Reject ungrounded claims and enforce "insufficient context" fallback on low-similarity queries.'
      }
    ],
    workflowSpecs: [
      {
        title: 'RAG Quality Gates',
        bullets: [
          'Every generated claim maps to a retrieved chunk ID with non-empty source metadata.',
          'Low-similarity queries (< threshold) trigger explicit abstention instead of parametric guessing.',
          'Token budget caps prevent noisy tail chunks from diluting top evidence.'
        ]
      }
    ],
    skillMarkdown: `---
name: rag-retrieval-audit
description: Evaluate and harden RAG pipelines across chunking, Top-K recall, similarity thresholds, citation grounding, and low-evidence abstention.
---

# RAG Retrieval & Grounding Audit

Diagnose retrieval failures separately from generation failures.

## Audit Checklist
1. **Chunk Integrity:** Verify headings, code fences, and source URLs/IDs stay attached to each chunk.
2. **Recall Gate:** Measure whether the gold chunk appears in Top-K before changing the prompt.
3. **Threshold Abstention:** If \`max(score) < threshold\`, return an explicit insufficient-context response rather than letting the LLM improvise.
4. **Citation Verification:** Require output claims to cite retrieved chunk IDs and verify cited IDs exist in the retrieved set.`,
    examplePrompt: 'Audit pipeline RAG kami menggunakan rag-retrieval-audit: periksa apakah chunk kehilangan judul section, tentukan threshold abstention saat similarity rendah, dan rancang 10 test case golden query.',
    references: []
  },
  {
    id: 'tdd-agent-workflow',
    slug: 'tdd-agent-workflow',
    title: 'TDD Agent Workflow (Red-Green-Refactor)',
    tagline: 'Strict test-first discipline for coding agents: watch a test fail for the right reason before writing production code, then verify full suite + build.',
    category: 'agent-workflows',
    featured: false,
    version: '1.0.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'Codex'],
    tags: ['tdd', 'red-green-refactor', 'testing', 'node-test', 'verification'],
    installPath: '.agents/skills/tdd-agent-workflow/SKILL.md',
    trigger: 'Enforce test-driven development before implementing any feature or bugfix',
    prerequisites: [
      {
        title: 'Node Test Runner',
        commands: ['npm test'],
        note: 'Uses built-in node --test (Node 18+) or any project test command.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'RED — Write Minimal Failing Test',
        description: 'Write one clear test describing the desired behavior using real code paths (avoid mocking the unit under test).',
        code: 'node --test test/skills-slice.test.js'
      },
      {
        step: 2,
        title: 'Verify RED — Confirm Failure Reason',
        description: 'Run the test and verify it fails because the feature is missing or buggy, not because of a syntax typo.',
        code: 'node --test test/skills-utils.test.js'
      },
      {
        step: 3,
        title: 'GREEN & Full Gate — Minimal Code + Lint + Build',
        description: 'Implement the simplest code to pass, then run the entire project test suite, linter, and production build.',
        code: 'npm test && npm run lint && npm run build'
      }
    ],
    workflowSpecs: [
      {
        title: 'Non-Negotiable Verification Rules',
        bullets: [
          'No production code without watching a failing test first.',
          'Never mock internal logic just to force a green assertion.',
          'Always run the full suite (`npm test`), linter, and build after the final edit.'
        ]
      }
    ],
    skillMarkdown: `---
name: tdd-agent-workflow
description: Enforce Red-Green-Refactor test-first implementation and fresh verification evidence before completion claims.
---

# TDD Agent Workflow

## The Iron Law
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST.

## Cycle
1. **RED:** Write one focused test capturing the exact expected behavior.
2. **Verify RED:** Run the test and confirm it fails for the missing behavior.
3. **GREEN:** Write minimal, clean code to make that test pass.
4. **REFACTOR:** Remove duplication while keeping all tests green.
5. **Verify Suite:** Run full \`npm test\`, \`npm run lint\`, and \`npm run build\` before claiming completion.`,
    examplePrompt: 'Implementasikan reducer resetFilters di skillsSlice dengan mengikuti tdd-agent-workflow: tulis test gagal dulu di test/skills-slice.test.js, tunjukkan output fail, lalu implementasikan hingga seluruh npm test lulus.',
    references: []
  },
  {
    id: 'security-review-gate',
    slug: 'security-review-gate',
    title: 'LLM & Web App Security Gate',
    tagline: 'Focused security review covering server-side API key isolation, markdown XSS sanitization, IP rate limiting, and production bundle secret scanning.',
    category: 'quality-security',
    featured: false,
    version: '1.1.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor', 'General LLM'],
    tags: ['security', 'xss', 'api-key', 'rate-limit', 'bundle-scan'],
    installPath: '.agents/skills/security-review-gate/SKILL.md',
    trigger: 'Run a focused security review on API routes, client bundle, or markdown rendering',
    prerequisites: [
      {
        title: 'Build & Exposure Test',
        commands: ['npm run build', 'node --test test/api-key-exposure.test.js'],
        note: 'Verifies no server secret leaks into dist/.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Verify Server-Side Secret Isolation',
        description: 'Confirm provider keys use non-VITE environment variables inside api/ serverless handlers and never appear in dist/ JS bundles.',
        code: 'node --test test/api-key-exposure.test.js'
      },
      {
        step: 2,
        title: 'Inspect HTML/Markdown & URL Handling',
        description: 'Escape raw HTML before formatting markdown and allow only https:/http: URLs (block javascript: and data: schemes).',
        code: 'node --test test/chatbot-markdown.test.js'
      },
      {
        step: 3,
        title: 'Check Rate Limiting & Input Bounds',
        description: 'Validate request payload shape, message count, character caps, and per-IP rate limits on all /api/ endpoints.',
        code: 'npm test'
      }
    ],
    workflowSpecs: [
      {
        title: 'Security Baseline Checks',
        bullets: [
          'Zero provider API keys prefixed with `VITE_` or referenced in `src/`.',
          'Strict `http://` / `https://` URL allowlist in link renderers.',
          'Bounded request bodies and rate limits on `/api/chat`.'
        ]
      }
    ],
    skillMarkdown: `---
name: security-review-gate
description: Audit web and AI applications for client bundle secret leaks, XSS in markdown rendering, unsafe URL schemes, and missing API rate/input limits.
---

# LLM & Web App Security Gate

## Audit Pillars
1. **Secret Isolation:** Ensure model/API keys stay strictly server-side (never \`VITE_*\` in browser code) and verify compiled \`dist/\` bundles with automated tests.
2. **Output Sanitization:** Escape HTML entities before markdown formatting and block \`javascript:\` / \`data:\` links.
3. **Abuse Controls:** Enforce method checks, bounded payload sizes, role allowlists, and IP rate limits on API routes.`,
    examplePrompt: 'Jalankan security-review-gate pada fitur AI Skills Hub dan /api/chat untuk memastikan markdown/link eksternal aman dari XSS dan build dist/ bebas secret.',
    references: []
  },
  {
    id: 'ui-antislop-review',
    slug: 'ui-antislop-review',
    title: 'UI Anti-Slop & Accessibility Gate',
    tagline: 'Design hygiene review eliminating generic AI boilerplate UI while enforcing contrast, keyboard navigation, :focus-visible rings, and mobile reflow.',
    category: 'quality-security',
    featured: false,
    version: '1.0.0',
    compatibleWith: ['Claude Code', 'Antigravity', 'Cursor'],
    tags: ['ui', 'accessibility', 'a11y', 'responsive', 'css', 'keyboard'],
    installPath: '.agents/skills/ui-antislop-review/SKILL.md',
    trigger: 'Audit UI components for visual cohesion, keyboard accessibility, and mobile responsiveness',
    prerequisites: [
      {
        title: 'Lint & Production Build',
        commands: ['npm run lint', 'npm run build'],
        note: 'Pair with manual keyboard tab-order & mobile viewport inspection.'
      }
    ],
    usageSteps: [
      {
        step: 1,
        title: 'Verify Keyboard Navigation & Focus States',
        description: 'Check that all interactive tabs, filters, links, and copy buttons support keyboard focus with visible `:focus-visible` outlines and 44px minimum touch targets.',
        code: 'Inspect tablist ArrowLeft/ArrowRight/Home/End handling and :focus-visible CSS rules.'
      },
      {
        step: 2,
        title: 'Check Responsive Reflow & Code Block Overflow',
        description: 'Ensure grids collapse cleanly (3 -> 2 -> 1 column) and long CLI/SKILL.md code blocks scroll horizontally inside containers without breaking page width.',
        code: 'npm run build'
      },
      {
        step: 3,
        title: 'Enforce Visual Cohesion',
        description: 'Use the existing portfolio token palette, typography scale, and spacing rhythm rather than generic card clutter or decorative badges.',
        code: 'npm run lint'
      }
    ],
    workflowSpecs: [
      {
        title: 'Accessibility & Layout Checklist',
        bullets: [
          'Minimum 44x44px hit targets on tabs, filter buttons, and action controls.',
          'Visible `:focus-visible` ring on every interactive control.',
          'Zero horizontal viewport overflow at 360px mobile width even with long CLI snippets.'
        ]
      }
    ],
    skillMarkdown: `---
name: ui-antislop-review
description: Audit interfaces for visual craft, consistent design tokens, keyboard accessibility, focus visibility, tap targets, and clean mobile reflow.
---

# UI Anti-Slop & Accessibility Gate

## Checklist
1. **Focus & Keyboard:** Every button, link, and tab has a visible \`:focus-visible\` ring and full keyboard support (\`ArrowLeft\`/\`ArrowRight\`/\`Home\`/\`End\` on tablists).
2. **Touch & Mobile Reflow:** Controls meet 44px minimum height; grids collapse cleanly down to 360px without horizontal page scroll.
3. **Code & Pre Overflow:** Long commands and \`SKILL.md\` blocks stay bounded with \`overflow-x: auto\`.
4. **System Consistency:** Reuse the app's existing typography, surface hierarchy, and accent palette.`,
    examplePrompt: 'Review komponen Playground.jsx, SkillCard.jsx, dan SkillDetailPage.jsx memakai ui-antislop-review agar keyboard tablist, :focus-visible, dan tampilan mobile 360px rapi tanpa overflow.',
    references: []
  }
]

export const aiSkills = rawAiSkills.map((skill) => ({
  ...skill,
  webChatGuide: createWebChatGuide(skill)
}))
