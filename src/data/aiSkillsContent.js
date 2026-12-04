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
    ' Di chat web Gemini Pro (fitur Task), AI akan menyusun kode TypeScript lirik, konfigurasi look knobs, serta checklist lint & render secara bertahap; eksekusi yt-dlp, faster-whisper, FFmpeg, dan Playwright tetap dijalankan di terminal lokal Anda.'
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
