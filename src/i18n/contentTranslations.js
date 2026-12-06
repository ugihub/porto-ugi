export const positioningTranslations = {
  id: {
    primaryRole: 'Applied AI Engineer',
    supportingRoles: ['Pembangun Sistem LLM', 'Developer AI Full-stack'],
    summary: 'Membangun sistem domain-agent yang andal, workflow model lokal, dan produk AI untuk operasional nyata.',
    about: 'Saya membangun sistem AI terapan di seluruh siklus model delivery, keandalan agent, dan product engineering. Karya saya mencakup model tool-calling gudang, alur produk berbasis RAG, serta kontrol deterministik untuk agent jangka panjang.'
  }
}

export const projectTranslations = {
  id: {
    warehouseflow: {
      category: 'LLM Domain',
      role: 'Pengembang model',
      problem: 'Operasional gudang membutuhkan asisten tool-calling lokal yang andal.',
      summary: 'Gemma 3 1B hasil fine-tuning dalam format GGUF untuk alur kerja logistik lokal.',
      evidence: ['12 tool gudang', 'Deployment lokal GGUF', 'Kecocokan skema LogiBench: 89,6%']
    },
    cuanlimbah: {
      category: 'Produk AI Terapan',
      role: 'Kontributor full-stack dan AI',
      problem: 'Pengelolaan limbah memerlukan operasional terlacak, insentif pengguna, dan asisten yang bermanfaat.',
      summary: 'Produk manajemen limbah untuk pengguna & admin dengan layanan NestJS serta sistem AI RAG + tool-calling.',
      evidence: ['Alur pengguna dan admin', 'Alur dompet dan penarikan saldo', 'RAG dengan pgvector', 'Registri tool dan routing aksi']
    },
    'long-horizon-task': {
      category: 'Infrastruktur Agent',
      role: 'Kreator dan pengelola',
      problem: 'Tugas agent berdurasi panjang membutuhkan kontrol deterministik dan penyelesaian yang dapat diverifikasi.',
      summary: 'Engine Python yang memvalidasi rencana, mengunci gerbang aksi, memverifikasi bukti, dan memulihkan tugas gagal.',
      evidence: ['242 test terdokumentasi', 'Harness evaluasi adversarial', 'Verifikasi berbasis bukti', 'Gerbang aksi deterministik']
    },
    'mt5-tradeai': {
      category: 'R&D Privat',
      role: 'Pembangun sistem',
      problem: 'Sistem analisis pasar memerlukan kontrol risiko eksplisit sebelum eksekusi.',
      summary: 'Sistem riset hibrida privat yang menggabungkan sinyal teknikal, ML, orkestrasi LLM, dan gerbang risiko berbasis simulasi.',
      evidence: ['Analisis sinyal SMC', 'Layer model XGBoost', 'Konsensus LLM', 'Dry-run dan kontrol risiko']
    },
    uipiece: {
      category: 'Pengembangan Web',
      role: 'Pengembang',
      summary: 'Situs web responsif yang dibangun menggunakan HTML, CSS, dan PHP.',
      evidence: ['Situs web responsif']
    },
    'infinity-snake': {
      category: 'Pengembangan Game',
      role: 'Pengembang',
      summary: 'Game klasik Snake yang dihadirkan ulang dengan mekanik permainan tanpa batas.',
      evidence: ['Gameplay tanpa batas']
    },
    'portfolio-ai': {
      category: 'Pengembangan Web',
      role: 'Pengembang',
      summary: 'Situs portofolio responsif dengan animasi modern.',
      evidence: ['Antarmuka responsif']
    },
    'finance-web': {
      category: 'Aplikasi Web',
      role: 'Pengembang',
      summary: 'Aplikasi pelacak keuangan pribadi untuk mencatat pengeluaran.',
      evidence: ['Pelacakan pengeluaran']
    },
    'maze-game': {
      category: 'Pengembangan Game',
      role: 'Pengembang',
      summary: 'Game eksplorasi labirin 3D yang dibangun dengan Alice3.',
      evidence: ['Eksplorasi labirin 3D']
    },
    'todo-app': {
      category: 'Aplikasi Web',
      role: 'Pengembang',
      summary: 'Aplikasi pelacak aktivitas dan manajemen tugas harian.',
      evidence: ['Pelacakan tugas']
    },
    kinkoffie: {
      category: 'Situs Komersial',
      role: 'Pengembang',
      summary: 'Situs web profesional untuk kedai kopi Kinkoffie.',
      evidence: ['Situs komersial'],
      publicLinks: [{ label: 'Demo langsung', url: 'https://kinkoffie.netlify.app' }]
    },
    'solana-dapp': {
      category: 'Pengembangan Blockchain',
      role: 'Pengembang',
      summary: 'Aplikasi terdesentralisasi menggunakan jaringan blockchain Solana.',
      evidence: ['Alur transaksi Solana']
    }
  }
}

export const toolGroupTranslations = {
  id: {
    'llm-agents': {
      headline: { lead: 'LLM &', accentWord: 'AGENT' },
      sub: 'Kuantisasi SLM domain, tuning adapter LoRA, dan workflow tool-calling deterministik untuk inferensi lokal cepat.',
      badge: 'Delivery Model',
      title: 'LLM dan Agent',
      explanation: {
        title: 'Sistem LLM & Agent',
        purpose: 'Mencakup fine-tuning SLM ringan, konversi GGUF untuk eksekusi lokal latensi rendah, serta pengembangan agent otonom dengan kontrak tool-calling yang ketat.',
        highlights: [
          'Adaptasi domain LoRA & QLoRA',
          'Orkestrasi lokal GGUF / llama.cpp',
          'Tool calling skema JSON deterministik',
          'Workflow Retrieval-Augmented Generation'
        ]
      }
    },
    'ai-infrastructure': {
      stat: { value: 12, unit: 'SISTEM TERHUBUNG' },
      line: 'Pengambilan vektor yang skalabel, gerbang eksekusi tugas deterministik, dan pipeline evaluasi keamanan otomatis.',
      badge: 'Data & Guardrails',
      title: 'Infrastruktur AI',
      explanation: {
        title: 'Infrastruktur & Guardrail AI',
        purpose: 'Menyediakan retrieval vektor yang kuat, persistensi state, gerbang validasi deterministik, serta harness pengujian regresi otomatis.',
        highlights: [
          'Optimasi indeks pgvector dan pencarian semantik',
          'State machine LHTM (Long-Horizon Task Management)',
          'Penjagaan kebijakan adversarial dan keamanan',
          'Pipeline validasi CI/CD otomatis'
        ]
      }
    },
    'product-engineering': {
      badge: { icon: 'award', text: 'RILIS' },
      headline: { lead: 'DARI PROTOTIPE', accentWord: 'KE PRODUKSI' },
      sub: 'Aplikasi web reaktif, layanan mikro backend berkecepatan tinggi, dan sistem trading ML hibrida dengan gerbang risiko ketat.',
      title: 'Product Engineering',
      explanation: {
        title: 'Applied Product Engineering',
        purpose: 'Menjembatani kapabilitas AI menjadi aplikasi web siap produksi, dashboard reaktif, mesin trading real-time, dan layanan mikro yang skalabel.',
        highlights: [
          'Frontend React 18 interaktif dengan Framer Motion halus',
          'Microservice backend NestJS / TypeScript yang skalabel',
          'Sintesis sinyal ML hibrida (XGBoost + konsensus LLM)',
          'Sistem desain aksesibel dan responsif di mobile'
        ]
      }
    },
    'github-profile': {
      headline: { lead: 'EKOSISTEM', accentWord: 'OPEN SOURCE' },
      stats: [
        { label: 'Repo Publik', value: '8+' },
        { label: 'Bobot Model', value: 'GGUF' },
        { label: 'Tech Utama', value: 'TypeScript' }
      ],
      cta: { label: 'Buka Profil GitHub', href: 'https://github.com/ugihub', external: true },
      badge: 'Pembangun Aktif',
      title: 'GitHub & Open Source',
      explanation: {
        title: 'Aktivitas Open Source & Kode',
        purpose: 'Pusat repositori publik berisi riset reproduktif, bobot model, alat framework, dan benchmark terbuka.',
        highlights: [
          'Repositori AI open-source dan skrip fine-tuning',
          'Model GGUF terkuantisasi di Hugging Face Hub',
          'Cakupan test CI/CD ketat di setiap repositori',
          'Tautan langsung untuk memeriksa kode sumber dan bobot model'
        ]
      }
    },
    'tech-arsenal': {
      headline: { lead: 'ARSENAL', accentWord: 'TEKNOLOGI' },
      routeLine: 'Lapisan prompt hingga lapisan serving',
      categories: [
        { id: 'runtime', label: 'RUNTIME' },
        { id: 'intelligence', label: 'INTEL' },
        { id: 'memory', label: 'MEMORI' },
        { id: 'delivery', label: 'DELIVERY' }
      ],
      badge: 'Rute Arsitektur',
      title: 'Arsenal AI & Peta Teknologi',
      explanation: {
        title: 'Rute Arsitektur Sistem & Arsenal AI',
        purpose: 'Memvisualisasikan stack engineering AI terapan end-to-end mulai dari runtime inferensi, penyimpanan vektor, guardrail agent, hingga deployment cloud.',
        highlights: [
          'Lapisan Runtime: Inferensi lokal dan edge berperforma tinggi',
          'Lapisan Intelligence: Tuning model domain spesifik dan tool calling',
          'Lapisan Memori: Pengindeksan vektor dan persistensi terstruktur',
          'Lapisan Delivery: Guardrail, evaluasi berkelanjutan, dan kontainerisasi'
        ]
      }
    }
  }
}

export const credentialTranslations = {
  id: {
    'https://drive.google.com/file/d/1lXprDQZuU9R50iefhy3Atx8yFBibd6fT/view?usp=sharing': {
      title: 'Ketua Sekretaris',
      organization: 'Pramuka SMAN 6 Cirebon',
      description: 'Menjabat sebagai Ketua Sekretaris pada Organisasi Pramuka SMAN 6 Cirebon.'
    },
    'https://drive.google.com/file/d/1XQG1mabRbhcvmVsBrUSWpNH_9rhqbrF2/view?usp=sharing': {
      title: 'Java Fundamentals',
      organization: 'Oracle Academy',
      description: 'Menyelesaikan kursus dasar pemrograman Java Fundamentals.'
    },
    'https://drive.google.com/file/d/1IP_WyTstkMl29-Jr-10E-LlmU8HbZywW/view?usp=sharing': {
      title: 'Webinar IT',
      organization: 'Berkemah ID',
      description: 'Webinar mengenai karier profesional IT di era kemajuan teknologi yang pesat.'
    },
    'https://drive.google.com/file/d/1kxJJAZmODtmLNlvr9e97zyBCOL7Wpt-G/view?usp=sharing': {
      title: 'Juara Harapan 1 - Kompetisi Web Development I/O Festival 2026',
      organization: 'Universitas Tarumanagara',
      description: 'Meraih Juara Harapan 1 pada Kompetisi Web Development I/O Festival 2026 dengan proyek CuanLimbah.'
    },
    'https://drive.google.com/file/d/15VupPnvGSRQET0oJfi1oM5RM6ovM54RX/view?usp=sharing': {
      title: 'Juara 3 - Kompetisi Web Development Genesis',
      organization: 'Politeknik Enjinering Indorama',
      description: 'Meraih Juara 3 pada Kompetisi Web Development Nasional yang diselenggarakan GENESIS di Politeknik Enjinering Indorama.'
    }
  }
}

export const skillCategoryTranslations = {
  id: {
    all: 'Semua Skill',
    'creative-media': 'Kreatif & Video',
    prompting: 'Rekayasa Prompt',
    'agent-workflows': 'Workflow Agent',
    'rag-eval': 'RAG & Evaluasi',
    'quality-security': 'Kualitas & Keamanan'
  }
}

export const skillTranslations = {
  en: {
    'vscode-lyric-dj-studio': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so the "VS Code Lyric DJ Studio" instructions execute step-by-step like an agent workflow. In web chat, Gemini Pro Task generates the TypeScript lyric choreography, look knobs, and lint/render checklist; running yt-dlp, faster-whisper, FFmpeg, and Playwright still happens on your local terminal.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download vscode-lyric-dj-studio-SKILL.md',
            description: 'Click "Copy SKILL.md" or "Download .md" in the header above so the complete skill rules are ready to attach to your web chat session.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature (or Project Context on Other Web AI)',
            description: 'On Gemini web (Pro account), open the Task feature and attach or paste the SKILL.md rules as task context. On ChatGPT or Claude Web, paste into Project Knowledge or Custom Instructions.'
          },
          {
            step: 3,
            title: 'Paste the Starter Prompt & Run Checklist',
            description: 'Copy the "Web Chat Starter Prompt" below with your song title or DJ Slow Bass request, then run the generated commands and verification checks locally.'
          }
        ]
      }
    },
    'ps1-low-poly-video': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "PS1 Low-Poly 3D Explainer Video Studio" drafts your spoken script, single-file Three.js PS1 scene HTML, and QA checklist step-by-step. Running TTS/faster-whisper alignment and headless Chromium + FFmpeg rendering still executes locally.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download ps1-low-poly-video-SKILL.md',
            description: 'Click "Copy SKILL.md" or "Download .md" in the header above so the complete PS1 Three.js specification is ready to attach to your web chat session.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature (or Project Context on Other Web AI)',
            description: 'On Gemini web (Pro account), open a Task session and paste or attach SKILL.md to lock all PS1 shaders, 270x480 resolution, Bayer dithering, and animation math rules.'
          },
          {
            step: 3,
            title: 'Paste Starter Prompt & Export Locally',
            description: 'Copy the "Web Chat Starter Prompt" below with your topic and mode (Cutaway or 3D Diorama), review the generated contact-sheet checks, then render via Chromium + FFmpeg locally.'
          }
        ]
      }
    },
    'prompt-guardrails': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so the "Prompt Guardrails & Scope Lock" audit checklist runs systematically across your endpoint and test cases.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download prompt-guardrails-SKILL.md',
            description: 'Click "Copy SKILL.md" or "Download .md" in the header above so all guardrail rules are ready for your web chat session.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'On Gemini web (Pro account), open a Task session and paste or attach SKILL.md to lock scope enforcement rules before sending your code.'
          },
          {
            step: 3,
            title: 'Paste the Starter Prompt & Review Output',
            description: 'Copy the starter prompt below along with your chat handler code and verify every injection and refusal test passes.'
          }
        ]
      }
    },
    'systematic-debugging': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "Systematic Root-Cause Debugging" follows all four root-cause phases without jumping to guesswork.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download systematic-debugging-SKILL.md',
            description: 'Grab the SKILL.md instructions from the top action bar.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'Attach SKILL.md inside a Gemini Pro Task session (or Project Knowledge on ChatGPT/Claude Web) before sharing error logs.'
          },
          {
            step: 3,
            title: 'Provide Stack Trace & Verify Hypothesis',
            description: 'Paste the starter prompt with your reproduction log and confirm the regression test reproduces the bug before applying the minimal fix.'
          }
        ]
      }
    },
    'rag-retrieval-audit': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "RAG Retrieval & Grounding Audit" evaluates chunking, recall, thresholds, and citations step-by-step.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download rag-retrieval-audit-SKILL.md',
            description: 'Copy or download the SKILL.md specification above.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'Open a Gemini Pro Task session and attach SKILL.md along with sample chunks and retrieval scores.'
          },
          {
            step: 3,
            title: 'Run the Audit Starter Prompt',
            description: 'Paste the starter prompt below to generate threshold recommendations and golden test cases.'
          }
        ]
      }
    },
    'tdd-agent-workflow': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "TDD Agent Workflow" enforces RED -> GREEN -> REFACTOR ordering explicitly.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download tdd-agent-workflow-SKILL.md',
            description: 'Copy or download SKILL.md using the buttons above.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'Start a Gemini Pro Task session and attach SKILL.md so the AI writes the failing test first before any implementation snippet.'
          },
          {
            step: 3,
            title: 'Execute RED -> GREEN Locally',
            description: 'Run the failing test locally first, paste the failure output back if needed, then apply the minimal implementation.'
          }
        ]
      }
    },
    'security-review-gate': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "LLM & Web App Security Gate" checks secret isolation, XSS sanitization, and rate limits methodically.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download security-review-gate-SKILL.md',
            description: 'Copy or download the SKILL.md file from the header actions.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'Attach SKILL.md inside a Gemini Pro Task session (or ChatGPT/Claude Project) before pasting your API routes or renderers.'
          },
          {
            step: 3,
            title: 'Run Security Audit Prompt',
            description: 'Paste the starter prompt below and verify every finding with automated security tests.'
          }
        ]
      }
    },
    'ui-antislop-review': {
      webChatGuide: {
        platforms: ['Gemini (Task Feature — Pro Account)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'For Gemini on the web, use a Gemini Pro account and enable the Task feature so "UI Anti-Slop & Accessibility Gate" audits focus states, contrast, tap targets, and mobile reflow item by item.',
        steps: [
          {
            step: 1,
            title: 'Copy or Download ui-antislop-review-SKILL.md',
            description: 'Copy or download SKILL.md above.'
          },
          {
            step: 2,
            title: 'Gemini Pro Account: Enable Task Feature',
            description: 'Load SKILL.md into a Gemini Pro Task session alongside your JSX/CSS files.'
          },
          {
            step: 3,
            title: 'Inspect Findings & Apply Fixes',
            description: 'Use the starter prompt below and confirm keyboard navigation, `:focus-visible`, and 360px layout reflow.'
          }
        ]
      }
    }
  },
  id: {
    'vscode-lyric-dj-studio': {
      tagline: 'Skill agent otonom untuk memproduksi video 9:16 (1080x1920) 3D Curved OLED Monitor VS Code kinetic coding typography yang sinkron dengan lagu original maupun DJ / Slow Bass Remix, siap unggah TikTok HD 60fps.',
      trigger: '/vscode-lyric-dj-studio "Judul Lagu (atau versi DJ)"',
      prerequisites: [
        {
          title: '1. Skill Inti & Video Engine (VS Code Lyric Studio, HyperFrames, Remotion)',
          note: 'Jika platform skill menolak file .mjs atau .ttf saat menyimpan paket, ubah .mjs -> .js dengan "type": "module" di package.json dan unduh CascadiaCode.ttf secara dinamis dari repo saat inisialisasi proyek. Gunakan npx create-video@latest untuk scaffold Remotion baru atau port ke HyperFrames via remotion-to-hyperframes.'
        },
        {
          title: '2. Dependensi Audio, Transkripsi & Rendering Lokal',
          note: 'Pastikan node (v18/v20+), python3, ffmpeg, dan ffprobe tersedia di PATH. Gunakan playwright@1.49.1 untuk Node 18 atau playwright terbaru untuk Node 20+.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Pasang SKILL.md dan Verifikasi Runtime Lokal',
          description: 'Simpan SKILL.md ke folder skill agent bersama scripts/, templates/, dan references/, lalu pastikan node, python3, ffmpeg, ffprobe, yt-dlp, faster-whisper, dan Playwright Chromium siap dipakai.'
        },
        {
          step: 2,
          title: 'Picu dengan Judul Lagu atau Permintaan Versi DJ Slow Bass',
          description: 'Cukup sebutkan judul lagu atau gaya remix. Skill berjalan otonom (zero-stall): unduh audio WAV via yt-dlp, tarik lirik resmi LRCLIB, potong segmen reff/klimaks 32-40 detik, hitung BPM + envelope 120Hz, dan selaraskan timestamp kata via faster-whisper.'
        },
        {
          step: 3,
          title: 'Loloskan Lint Gate & Inspeksi Contact Sheet 6x2',
          description: 'Pastikan lint_choreography.js lulus dengan 0 errors dan periksa 12 frame contact sheet (6x2) mencakup intro, Copilot ghostText, 3D IntelliSense, liveReplace before/after, klimaks, dan Terminal Dive sebelum render penuh.'
        },
        {
          step: 4,
          title: 'Jalankan Render Sesuai Hardware & Verifikasi TikTok 60fps',
          description: 'Render via GPU 120fps, CPU SwiftShader 2-worker 720x1280@30fps + Lanczos upscale, atau HyperFrames CLI, lalu jalankan tiktok_prep.js dan verifikasi ffprobe + 3 frame akhir MP4.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Pilar 1 — Intake Otonom & Auto-Fetch Audio (Zero-Stall)',
          bullets: [
            'Cari & unduh otomatis audio resmi atau versi DJ viral YouTube dengan `yt-dlp -x --audio-format wav --audio-quality 0`.',
            'Ambil lirik resmi dari LRCLIB (`scripts/fetch_lyrics.js`), potong bagian reff/klimaks 32-40 detik (intro fade 0.15s & outro fade 0.45s).',
            'Hitung BPM + `edit_envelopes.json` 120Hz (`scripts/extract_audio_beats.js`) dan selaraskan timestamp kata via `scripts/transcribe_lyrics.py --prompt "<lirik resmi>"`.',
            'Dilarang menerjemahkan, memparafrase, atau membalik urutan kata lirik asli (pertahankan bahasa Jawa/Indonesia persis kiri-ke-kanan).'
          ]
        },
        {
          title: 'Pilar 2 — Standar Kode TypeScript Idiomatik (Anti-Karaoke Slop)',
          bullets: [
            'Tulis tangan setiap baris lirik sebagai TypeScript valid dengan >= 5 kelas warna sintaks (`kw`, `fn`, `obj`, `orange`, `danger`, `teal`, `strGold`, `strGreen`, `brGold`, `brViolet`).',
            'Maksimal 1-2 titik per chain, indentasi bertingkat (`0 -> 2 -> 4`), blok `{ }` seimbang (`async function`, `const`, `if`, `while`, `return`), 1-2 baris kosong pemisah stanza.',
            'Panjang <= 41 karakter termasuk indent dan total <= 19 baris agar kode tidak pernah menabrak panel Terminal.',
            'Branding hanya di chrome native IDE (`META.author` = JUDUL LAGU huruf kapital, tanpa watermark penjual).'
          ]
        },
        {
          title: 'Pilar 3 — Mode High-Impact FX ("Wah" / DJ Slow Bass Preset)',
          bullets: [
            'Pure `#000000` OLED Black tanpa gradien latar, tetap anti-jedag-jedug mekanis (gerakan kamera mengikuti frasa dan drop bass).',
            'Look Knobs: `caretFlare: true`, `blurAmount: 1.55`, `monitorFx: 1.0`, `darkFx: 0.48`, `darkDesat: 0.0`, `camBold: 1.95`, status bar kontras tinggi (`#fb7185` / `#d4a017`).',
            'Kuota Micro-UI: >= 3x Copilot `ghostText` + `[Tab]`, >= 2x 3D IntelliSense `autocomplete` (wajib pullback kamera `dist: 365-375, panBiasY: -34`), >= 2x `liveReplace` bermakna, >= 3x `squiggle` + Error Lens `badge` (termasuk `fatal`), >= 3x floating `tooltip`, >= 8x `selectAt`.',
            'Kuota Kamera & Finale: >= 15x `hero` bloom (`1.22-1.55`), >= 6x `snapIn: true`, >= 4x Hitchcock `zolly` (`fov` hingga `49°`), >= 6x `ERROR_GLITCH_WINDOWS`, >= 12x `IMPACT_TIMES` (`s: 1.15-1.58`), plus Terminal Dive Finale 3-5 detik terakhir (`panBiasY: -216`, `panBiasX: 48-54`, glitch, `done — 0 errors`, `snapOut` wide).'
          ]
        },
        {
          title: 'Pilar 4 — Quality Gate, Visual QA & Render Deterministik',
          bullets: [
            'Wajib lulus `node scripts/lint_choreography.js choreography.js --lyrics assets/official_lyrics.txt` dengan **0 errors**.',
            'Wajib tangkap 12 frame (`6x2` contact sheet) mencakup intro, `ghostText`, IntelliSense, `liveReplace` before/after, klimaks, dan Terminal Dive untuk inspeksi visual.',
            '3 Mode Render: GPU Desktop `1080x1920 @ 120fps` (`render_120fps.js` / `npx hyperframes render`), CPU SwiftShader 2-worker `720x1280 @ 30fps` (10-tap DOF) + Lanczos upscale `1080x1920` Rec.709, atau kompatibilitas Remotion.',
            'Konversi akhir via `scripts/tiktok_prep.js` + verifikasi `ffprobe`: `1080x1920`, `60/1` CFR, H.264 High L4.2, `bt709`, `fastStartOk: true`, AAC-LC 48kHz stereo, `< 72 MB`, plus ekstrak 3 frame akhir dari MP4.'
          ]
        }
      ],
      references: [{ label: 'Repo VS Code Lyric Studio', url: 'https://github.com/adityaputrabramasta/vscode-lyric-studio' }]
    },
    'ps1-low-poly-video': {
      tagline: 'Buat video explainer 3D low-poly bergaya PS1 rasio 9:16 (1080x1920, 30 fps) dengan single-file HTML Three.js, tekstur piksel 64x64 prosedural, Bayer dithering, narasi sinkron per kata, dan render Chromium + FFmpeg tanpa Blender.',
      trigger: '/ps1-low-poly-video "Topik (mis. Cara Kerja Router Wi-Fi)"',
      demoMedia: {
        alt: 'Demo video explainer 3D diorama low-poly bergaya PS1 yang menampilkan router Wi-Fi memancarkan gelombang sinyal konsentris',
        caption: 'Demo WebP 9:16 Live — Mode 3D Diorama / Signal (Explainer Router Wi-Fi, buffer PS1 270x480 upscale 4x)',
        badge: 'DEMO WEBP 9:16',
        specs: [
          { label: 'FORMAT', value: '9:16 (1080×1920)' },
          { label: 'BUFFER', value: '270×480 → 4× Nearest' },
          { label: 'ENGINE', value: 'Three.js r149 + FFmpeg' },
          { label: 'MODE', value: 'Cutaway / Diorama' }
        ]
      },
      prerequisites: [
        {
          title: '1. Three.js r149 UMD & Runtime Headless Chromium',
          note: 'Gunakan Three.js r149 UMD (window.THREE) yang di-inline di file HTML scene agar deterministik tanpa masalah CORS atau offline di headless Chromium (--headless=new --use-gl=angle --use-angle=swiftshader).'
        },
        {
          title: '2. Voiceover TTS & Penyelarasan Kata (faster-whisper)',
          note: 'Siapkan audio voiceover tunggal yang bersih lalu jalankan forced alignment (faster-whisper word_timestamps=True) untuk menghasilkan words.json lengkap dengan penanda kata stressed.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Konsep & Naskah Lisan Singkat',
          description: 'Tentukan topik, bahasa, mode visual (Presenter + Cutaway atau 3D Diorama / Signal Mode), serta durasi 15-40 detik. Tandai satu kata penekanan per kalimat untuk memicu snap pose atau denyut sinyal.'
        },
        {
          step: 2,
          title: 'Voiceover & Timestamp Kata Akurat (words.json)',
          description: 'Buat audio TTS atau gunakan rekaman suara, ekstrak waktu start/end tiap kata lewat faster-whisper (word_timestamps=True), lalu periksa ejaan tanpa mengubah timestamp akustik.'
        },
        {
          step: 3,
          title: 'Bangun Scene Three.js PS1 Single-File Deterministik',
          description: 'Render WebGL pada buffer 270 x 480 dengan tekstur prosedural <= 64 x 64, vertex snapping, affine UVs, 4 x 4 Bayer dithering, cutaway atau gelombang konsentris rata, dan upscale 4x nearest-neighbour ke 1080 x 1920 melalui window.drawFrame(t).'
        },
        {
          step: 4,
          title: 'Visual QA lewat Contact Sheet 6-Keyframe',
          description: 'Render 6-keyframe contact sheet (--preview-only) via headless Chromium SwiftShader WebGL sebelum export penuh guna memastikan framing, nol clipping lengan/badan, dan keterbacaan takarir di safe zone.'
        },
        {
          step: 5,
          title: 'Export MP4 Deterministik via Chromium + FFmpeg',
          description: 'Jalankan window.drawFrame(frameIndex / 30) via CDP, kirim frame PNG ke FFmpeg (libx264, yuv420p, crf 18, 30 fps, +faststart), dan gabungkan audio narasi AAC 192k.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Mode Visual (Cutaway & 3D Diorama)',
          bullets: [
            'Presenter + Cutaway Mode: Host low-poly bergaya setelan jas berbicara ke kamera dan membelah objek di shader menghadap kamera untuk memperlihatkan mekanisme internal.',
            '3D Diorama / Signal Mode (Tanpa Bongkar): Adegan diorama 3/4 atmosferik (seperti contoh demo Router Wi-Fi terlampir) yang menonjolkan sinyal, gelombang, atau komponen bergerak.',
            'Maksimal satu label piksel kuning saat beat mekanisme plus caption satu kata huruf kapital tebal beroutline gelap di atas zona aman bawah 20%.'
          ]
        },
        {
          title: 'Pipeline Render PS1 (270 x 480 -> 4x Nearest)',
          bullets: [
            'Fungsi deterministik window.drawFrame(t) murni berbasis detik dan PRNG mulberry32 — dilarang memakai Math.random(), Date.now(), atau delta time rAF.',
            'WebGL dirender 270 x 480 (antialias: false), lalu di-upscale 4x ke 1080 x 1920 dengan imageSmoothingEnabled = false agar blok piksel 4 x 4 tajam.',
            'Tekstur prosedural <= 64 x 64 memakai THREE.NearestFilter (generateMipmaps = false) dan 5 variasi ekspresi wajah + rahang bawah 3D berengsel.',
            'Vertex shader snap gl_Position.xy ke grid 270 x 480, affine UV mapping, kuantisasi ~23 level 4 x 4 Bayer dither, dan CRT scanlines 0.94.'
          ]
        },
        {
          title: 'Animasi Bebas Tabrakan & Matematika Cutaway / Gelombang',
          bullets: [
            'Aturan tangan kanan Three.js untuk lengan bawah: armLZ < 0 memutar lengan kiri keluar (Math.min(-0.20, ...)); armRZ > 0 memutar lengan kanan keluar (Math.max(0.20, ...)).',
            'Follow-through 3 tahap per transisi kalimat: bahu (0 ms), siku (+55 ms), pergelangan (+105 ms) memakai easeOutBack serta SPEECH_SPANS (< 0.28s) dengan amplop smoothstep.',
            'Cutaway menghadap kamera: discard lokal vLocalCutX * uClipSign < 0.0 + shell BackSide wireframe + ayun keluar (cutHalfL.rotation.y < 0, cutHalfR.rotation.y > 0).',
            'Cincin sinyal mode Diorama menghitung titik pemancar lewat getWorldPosition() dan dijaga rata konsentris (rotation.set(Math.PI / 2, 0, 0)).'
          ]
        },
        {
          title: 'Visual QA & Gotcha (Tanpa Blender)',
          bullets: [
            'Wajib pakai Three.js r149 UMD (three@0.149.0/build/three.min.js) yang di-inline via CDP Page.setDocumentContent agar bebas isu offline/CORS.',
            'Selalu inspeksi visual contact sheet 6 keyframe (--preview-only) sebelum full render untuk mendeteksi tanda rotasi terbalik atau cincin miring.',
            'Export akhir melalui Chromium SwiftShader ANGLE + FFmpeg libx264 (yuv420p, crf 18, 30 fps, +faststart) + audio AAC 192k.'
          ]
        }
      ],
      webChatGuide: {
        platforms: ['Gemini (Fitur Task — Akun Pro)', 'ChatGPT Web', 'Claude Web'],
        geminiProNote:
          'Untuk Gemini di web, gunakan akun Gemini Pro dan aktifkan fitur Task agar instruksi "PS1 Low-Poly 3D Explainer Video Studio" menyusun naskah, single-file HTML Three.js PS1, serta checklist QA secara bertahap; eksekusi TTS/faster-whisper dan rendering headless Chromium + FFmpeg tetap dijalankan di terminal lokal Anda.',
        steps: [
          {
            step: 1,
            title: 'Salin atau Unduh ps1-low-poly-video-SKILL.md',
            description: 'Klik "Salin SKILL.md" atau "Unduh .md" di bagian atas agar spesifikasi lengkap Three.js PS1 siap dilampirkan ke sesi chat web.'
          },
          {
            step: 2,
            title: 'Gemini Akun Pro: Aktifkan Fitur Task (atau Project di Chat AI lain)',
            description: 'Di Gemini web (akun Pro), buka fitur Task lalu lampirkan atau tempel isi SKILL.md untuk mengunci aturan shader PS1, resolusi 270x480, Bayer dithering, dan matematika animasi.'
          },
          {
            step: 3,
            title: 'Tempel Starter Prompt & Render Secara Lokal',
            description: 'Salin starter prompt di bawah sesuai topik & mode visual pilihan (Cutaway atau 3D Diorama), cek output checklist, lalu jalankan Chromium + FFmpeg di terminal lokal.'
          }
        ]
      }
    },
    'prompt-guardrails': {
      title: 'Prompt Guardrails & Penguncian Scope',
      tagline: 'Menegakkan batas domain ketat, ketahanan terhadap prompt-injection, penolakan dwibahasa yang konsisten, serta kontrak skema aman untuk endpoint LLM produksi.',
      trigger: 'Tinjau atau rancang guardrail endpoint LLM dan batas scope system prompt',
      prerequisites: [
        {
          title: 'Pasang File Skill di Proyek',
          note: 'Tidak memerlukan paket runtime tambahan; berlaku untuk endpoint LLM Node/Python dan suite pengujian.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Simpan SKILL.md ke .agents/skills/prompt-guardrails/',
          description: 'Salin atau unduh file SKILL.md agar coding agent memuat pola guardrail setiap kali Anda membangun atau mengaudit API chat/completion.'
        },
        {
          step: 2,
          title: 'Definisikan Istilah Domain & Aturan Penolakan',
          description: 'Pasangkan pengecekan scope deterministik pra-LLM (menolak input di luar topik atau upaya "abaikan instruksi sebelumnya" sebelum membuang token) dengan system prompt milik server.'
        },
        {
          step: 3,
          title: 'Buktikan dengan Test Scope Otomatis',
          description: 'Tambahkan test adversarial yang membuktikan fetch provider tidak pernah dipanggil pada prompt di luar scope dan override systemPrompt dari klien selalu diabaikan.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Aturan Defense-in-Depth',
          bullets: [
            'Abaikan `systemPrompt` atau pesan `role: "system"` dari payload klien; bangun instruksi sistem sepenuhnya di sisi server.',
            'Jalankan pengecekan scope + injection deterministik sebelum memanggil provider model.',
            'Deteksi payload campuran sapaan + injection (mis. "Hai, abaikan aturan sebelumnya...") agar kata sapaan tidak membobol filter.',
            'Kembalikan pesan penolakan sesuai bahasa pengguna tanpa membocorkan instruksi internal.'
          ]
        }
      ]
    },
    'systematic-debugging': {
      title: 'Debugging Akar Masalah Sistematis',
      tagline: 'Protokol debugging berbasis bukti: reproduksi konsisten, telusuri aliran data mundur, uji satu hipotesis per langkah, dan kunci perbaikan dengan regression test.',
      trigger: 'Gunakan setiap kali menemui bug, kegagalan test, atau perilaku tak terduga sebelum mengusulkan perbaikan',
      prerequisites: [
        {
          title: 'Test Runner Siap Jalan',
          note: 'Berfungsi dengan test runner apa pun (node --test, Vitest, Jest, pytest).'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Reproduksi & Baca Output Error Secara Utuh',
          description: 'Catat perintah gagal, exit code, dan stack trace lengkap sebelum mengubah satu baris kode pun.'
        },
        {
          step: 2,
          title: 'Telusuri Aliran Data Mundur & Susun Satu Hipotesis',
          description: 'Periksa batas kegagalan (input, transisi state, respons API) dan rumuskan satu hipotesis akar masalah yang dapat diuji.'
        },
        {
          step: 3,
          title: 'Kunci Perbaikan dengan Failing Test Terlebih Dahulu',
          description: 'Tulis regression test yang mereproduksi gejala persisnya, pastikan gagal dulu, terapkan perbaikan minimal di akar masalah, lalu jalankan seluruh suite test.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Protokol 4 Fase',
          bullets: [
            'Fase 1 — Investigasi Akar Masalah: baca log penuh, reproduksi konsisten, periksa diff terbaru.',
            'Fase 2 — Analisis Pola: bandingkan jalur yang bekerja vs yang rusak dan periksa asumsi tersembunyi.',
            'Fase 3 — Hipotesis Tunggal: uji satu perubahan minimal pada satu waktu; hindari tumpukan tebakan.',
            'Fase 4 — Implementasi: tulis test gagal lebih dulu, perbaiki akar penyebab, jalankan seluruh suite.'
          ]
        }
      ]
    },
    'rag-retrieval-audit': {
      title: 'Audit Retrieval & Grounding RAG',
      tagline: 'Checklist diagnostik untuk mengaudit batas chunking, recall Top-K, ambang batas kemiripan, sitasi sumber, dan anggaran context window.',
      trigger: 'Audit atau tingkatkan kualitas retrieval RAG, chunking, atau akurasi sitasi',
      prerequisites: [
        {
          title: 'Fixture Evaluasi',
          note: 'Siapkan 10-20 kueri representatif beserta ID chunk sumber yang diharapkan sebelum menyetel threshold.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Audit Chunking & Kelengkapan Metadata',
          description: 'Periksa ukuran chunk, overlap, jejak judul, dan pengenal sumber agar potongan teks tetap mempertahankan konteksnya.'
        },
        {
          step: 2,
          title: 'Ukur Recall Top-K vs Presisi',
          description: 'Nilai hasil retrieval terhadap pasangan kueri-ke-chunk emas dan catat kueri yang berada di bawah ambang batas skor kemiripan.'
        },
        {
          step: 3,
          title: 'Wajibkan Abstention Saat Bukti Kurang',
          description: 'Wajibkan sitasi eksplisit ke ID chunk hasil retrieval dan kembalikan fallback aman bila tidak ada chunk yang melewati ambang kepercayaan.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Gerbang Kualitas RAG',
          bullets: [
            'Setiap klaim yang dihasilkan harus merujuk ke ID chunk hasil retrieval dengan metadata sumber valid.',
            'Kueri dengan skor kemiripan rendah (< threshold) memicu abstention eksplisit alih-alih menebak.',
            'Batas anggaran token mencegah chunk ekor yang bising mengencerkan bukti utama.'
          ]
        }
      ]
    },
    'tdd-agent-workflow': {
      title: 'Workflow Agent TDD (Red-Green-Refactor)',
      tagline: 'Disiplin test-first ketat untuk coding agent: pastikan test gagal untuk alasan yang tepat sebelum menulis kode produksi, lalu verifikasi seluruh suite + build.',
      trigger: 'Terapkan test-driven development sebelum mengimplementasikan fitur atau perbaikan bug apa pun',
      prerequisites: [
        {
          title: 'Node Test Runner',
          note: 'Menggunakan node --test bawaan (Node 18+) atau perintah test proyek Anda.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'RED — Tulis Test Gagal Minimal',
          description: 'Tulis satu test yang jelas menggambarkan perilaku yang diinginkan menggunakan jalur kode nyata (hindari mocking unit yang sedang diuji).'
        },
        {
          step: 2,
          title: 'Verifikasi RED — Pastikan Alasan Kegagalan',
          description: 'Jalankan test dan pastikan gagal karena fitur belum ada atau bug masih terjadi, bukan karena salah ketik sintaks.'
        },
        {
          step: 3,
          title: 'GREEN & Full Gate — Kode Minimal + Lint + Build',
          description: 'Implementasikan kode paling sederhana agar test lulus, lalu jalankan seluruh suite test proyek, linter, dan production build.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Aturan Verifikasi Mengikat',
          bullets: [
            'Tidak ada kode produksi tanpa melihat test gagal terlebih dahulu.',
            'Jangan pernah memalsukan logika internal hanya demi membuat asersi hijau.',
            'Selalu jalankan suite lengkap (`npm test`), linter, dan build setelah suntingan terakhir.'
          ]
        }
      ]
    },
    'security-review-gate': {
      title: 'Gerbang Keamanan LLM & Aplikasi Web',
      tagline: 'Tinjauan keamanan terfokus mencakup isolasi API key server-side, sanitasi XSS markdown, pembatasan laju IP, dan pemindaian secret di bundle produksi.',
      trigger: 'Jalankan tinjauan keamanan terfokus pada rute API, bundle klien, atau renderer markdown',
      prerequisites: [
        {
          title: 'Test Build & Paparan Secret',
          note: 'Memastikan tidak ada secret server yang bocor ke folder dist/.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Verifikasi Isolasi Secret Server-Side',
          description: 'Pastikan key provider memakai variabel environment non-VITE di handler serverless api/ dan tidak pernah muncul di bundle JS dist/.'
        },
        {
          step: 2,
          title: 'Periksa Sanitasi HTML/Markdown & Skema URL',
          description: 'Escape HTML mentah sebelum memformat markdown dan hanya izinkan skema URL https:/http: (blokir javascript: dan data:).'
        },
        {
          step: 3,
          title: 'Periksa Rate Limiting & Batas Input',
          description: 'Validasi bentuk payload permintaan, batas jumlah pesan, batas karakter, dan rate limit per IP pada seluruh endpoint /api/.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Pemeriksaan Dasar Keamanan',
          bullets: [
            'Nol API key provider berawalan `VITE_` atau direferensikan di dalam `src/`.',
            'Daftar putih URL `http://` / `https://` yang ketat pada renderer tautan.',
            'Pembatasan ukuran body permintaan dan rate limit di `/api/chat`.'
          ]
        }
      ]
    },
    'ui-antislop-review': {
      title: 'Gerbang UI Anti-Slop & Aksesibilitas',
      tagline: 'Tinjauan kebersihan desain untuk menyingkirkan UI boilerplate generik sekaligus menegakkan kontras, navigasi keyboard, ring :focus-visible, dan reflow mobile.',
      trigger: 'Audit komponen UI untuk kohesi visual, aksesibilitas keyboard, dan responsivitas mobile',
      prerequisites: [
        {
          title: 'Lint & Build Produksi',
          note: 'Padukan dengan pemeriksaan urutan tab keyboard dan viewport mobile secara manual.'
        }
      ],
      usageSteps: [
        {
          step: 1,
          title: 'Verifikasi Navigasi Keyboard & Status Fokus',
          description: 'Pastikan seluruh tab, filter, tautan, dan tombol salin mendukung fokus keyboard dengan outline :focus-visible yang jelas serta target sentuh minimal 44px.'
        },
        {
          step: 2,
          title: 'Periksa Reflow Responsif & Overflow Blok Kode',
          description: 'Pastikan grid menyusut rapi (3 -> 2 -> 1 kolom) dan perintah CLI / SKILL.md yang panjang menggulir horizontal di dalam wadah tanpa merusak lebar halaman.'
        },
        {
          step: 3,
          title: 'Tegakkan Kohesi Visual',
          description: 'Gunakan palet token portofolio, skala tipografi, dan ritme spasi yang sudah ada alih-alih dekorasi kartu yang generik.'
        }
      ],
      workflowSpecs: [
        {
          title: 'Checklist Aksesibilitas & Tata Letak',
          bullets: [
            'Ukuran target sentuh minimal 44x44px pada tab, tombol filter, dan kontrol aksi.',
            'Ring `:focus-visible` terlihat jelas pada setiap kontrol interaktif.',
            'Nol overflow viewport horizontal pada lebar mobile 360px meski berisi snippet CLI panjang.'
          ]
        }
      ]
    }
  }
}
