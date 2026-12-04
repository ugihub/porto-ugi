import { aiSkills } from '../../data/aiSkillsContent.js'
import { localizeSkill } from '../language/i18nUtils.js'
import { buildSkillPath, parseSectionIdFromPath, parseSkillSlugFromPath } from '../skills/skillRouter.js'

export const SITE_URL = 'https://ugisugimanr.vercel.app'
export const SITE_NAME = 'Ugi Sugiman Rahmatullah'
export const SITE_ALTERNATE_NAME = 'Ugi Sugiman R'
export const SITE_IMAGE = 'https://ugisugimanr.vercel.app/logo.png'
export const PERSON_SAME_AS = [
  'https://github.com/ugihub',
  'https://www.linkedin.com/in/ugisugimanr',
  'https://huggingface.co/Ugisr',
  'https://www.instagram.com/ugisr_/'
]

const SECTION_SEO = {
  en: {
    hero: {
      path: '/',
      title: 'Ugi Sugiman Rahmatullah — Applied AI Engineer & LLM Systems Portfolio',
      description: 'Applied AI Engineer portfolio by Ugi Sugiman Rahmatullah. Domain-tuned LLMs (WarehouseFlow Gemma 3 1B IT), RAG systems (CuanLimbah), Long Horizon Task Manager, and curated SKILL.md workflows.',
      heading: 'Ugi Sugiman Rahmatullah — Applied AI Engineer',
      summary: 'Building domain-tuned LLMs, RAG pipelines, deterministic agent task controls, and production web AI applications.'
    },
    about: {
      path: '/about',
      title: 'About Ugi Sugiman Rahmatullah — Applied AI Engineer | ULBI',
      description: 'Background, verified competition awards (I/O Festival & GENESIS 2026), and applied AI engineering focus of Ugi Sugiman Rahmatullah from Universitas Logistik dan Bisnis Internasional (ULBI).',
      heading: 'About Ugi Sugiman Rahmatullah',
      summary: 'Applied AI Engineer & Informatic student at Universitas Logistik dan Bisnis Internasional (ULBI) building reliable agentic and full-stack AI systems.'
    },
    projects: {
      path: '/projects',
      title: 'AI Systems & Projects — WarehouseFlow, CuanLimbah & Agent Infra | Ugi Sugiman R',
      description: 'Explore applied AI systems by Ugi Sugiman Rahmatullah: WarehouseFlow Gemma 3 1B IT GGUF on Hugging Face, CuanLimbah RAG + pgvector, and Long Horizon Task Manager.',
      heading: 'Applied AI Systems & Engineering Projects',
      summary: 'Domain LLM fine-tuning, retrieval-augmented full-stack products, deterministic Python agent task engines, and R&D workflows.'
    },
    playground: {
      path: '/skills',
      title: 'AI Skills Hub (SKILL.md) — Curated Agent Workflows | Ugi Sugiman Rahmatullah',
      description: 'Browse, copy, and download curated SKILL.md workflows for coding agents (Antigravity, Claude Code, Codex) and Gemini Pro Tasks, including VSCode Lyric DJ Studio.',
      heading: 'AI Skills Hub (SKILL.md)',
      summary: 'Ready-to-install SKILL.md modules covering creative video rendering, prompt guardrails, RAG auditing, TDD agent loops, and security gates.'
    },
    contact: {
      path: '/contact',
      title: 'Contact Ugi Sugiman Rahmatullah — Hire Applied AI Engineer',
      description: 'Get in touch with Ugi Sugiman Rahmatullah for Applied AI Engineer roles, LLM/RAG product builds, or technical collaborations via Email, GitHub, and LinkedIn.',
      heading: 'Contact Ugi Sugiman Rahmatullah',
      summary: 'Connect for Applied AI Engineering collaborations, LLM tool-calling systems, and full-stack AI development.'
    }
  },
  id: {
    hero: {
      path: '/',
      title: 'Ugi Sugiman Rahmatullah — Portofolio Applied AI Engineer & Sistem LLM',
      description: 'Portofolio Applied AI Engineer oleh Ugi Sugiman Rahmatullah. Model LLM domain (WarehouseFlow Gemma 3 1B IT), sistem RAG (CuanLimbah), Long Horizon Task Manager, dan katalog SKILL.md.',
      heading: 'Ugi Sugiman Rahmatullah — Applied AI Engineer',
      summary: 'Membangun model LLM domain, pipeline RAG, kontrol agen deterministik, serta aplikasi AI full-stack siap produksi.'
    },
    about: {
      path: '/about',
      title: 'Tentang Ugi Sugiman Rahmatullah — Applied AI Engineer | ULBI',
      description: 'Profil, rekam jejak proyek AI, serta sertifikasi & penghargaan kompetisi (I/O Festival & GENESIS 2026) Ugi Sugiman Rahmatullah dari Universitas Logistik dan Bisnis Internasional (ULBI).',
      heading: 'Tentang Ugi Sugiman Rahmatullah',
      summary: 'Applied AI Engineer dan mahasiswa di Universitas Logistik dan Bisnis Internasional (ULBI) dengan fokus sistem LLM, RAG, dan rekayasa produk AI.'
    },
    projects: {
      path: '/projects',
      title: 'Proyek & Sistem AI — WarehouseFlow, CuanLimbah & Infrastruktur Agen | Ugi Sugiman R',
      description: 'Jelajahi proyek AI oleh Ugi Sugiman Rahmatullah: model GGUF WarehouseFlow Gemma 3 1B IT di Hugging Face, CuanLimbah dengan pgvector RAG, dan Long Horizon Task Manager.',
      heading: 'Sistem AI Terapan & Proyek Rekayasa',
      summary: 'Fine-tuning model SLM domain, produk full-stack berbasis RAG, mesin orkestrasi agen Python, dan riset sistem adaptif.'
    },
    playground: {
      path: '/skills',
      title: 'Hub Skill AI (SKILL.md) — Workflow Agen Terkurasi | Ugi Sugiman Rahmatullah',
      description: 'Salin dan unduh workflow SKILL.md siap pakai untuk agent coding (Antigravity, Claude Code, Codex) serta chat AI web seperti fitur Task di Gemini Pro, termasuk VSCode Lyric DJ Studio.',
      heading: 'Hub Skill AI (SKILL.md)',
      summary: 'Koleksi SKILL.md untuk automasi video lirik, guardrail prompt, audit RAG, workflow TDD agen, hingga review keamanan.'
    },
    contact: {
      path: '/contact',
      title: 'Kontak Ugi Sugiman Rahmatullah — Kolaborasi & Rekrutmen AI Engineer',
      description: 'Hubungi Ugi Sugiman Rahmatullah untuk posisi Applied AI Engineer, pengembangan sistem LLM/RAG, atau kolaborasi proyek melalui Email, GitHub, dan LinkedIn.',
      heading: 'Hubungi Ugi Sugiman Rahmatullah',
      summary: 'Terhubung untuk kolaborasi Applied AI Engineering, sistem tool-calling LLM, dan pengembangan produk berbasis AI.'
    }
  }
}

const buildWebsiteNode = () => ({
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  url: SITE_URL,
  inLanguage: ['en', 'id']
})

const buildPersonNode = () => ({
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAME,
  jobTitle: 'Applied AI Engineer',
  url: SITE_URL,
  image: SITE_IMAGE,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universitas Logistik dan Bisnis Internasional (ULBI)'
  },
  knowsAbout: [
    'Applied AI Engineering',
    'LLM Systems',
    'RAG',
    'Tool Calling',
    'AI Agents',
    'Python',
    'React',
    'NestJS'
  ],
  sameAs: PERSON_SAME_AS
})

const buildBreadcrumbNode = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
})

const buildSkillsItemListNode = () => ({
  '@type': 'ItemList',
  name: 'Curated AI Skills Hub',
  numberOfItems: aiSkills.length,
  itemListElement: aiSkills.map((skill, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: skill.title,
    url: `${SITE_URL}${buildSkillPath(skill.slug)}`
  }))
})

export const getAllStaticRoutes = () => [
  '/',
  '/about',
  '/projects',
  '/skills',
  '/contact',
  ...aiSkills.map((skill) => buildSkillPath(skill.slug))
]

const normalizePath = (pathname = '/') => {
  if (!pathname || pathname === '/') return '/'
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean || '/'
}

export const getSeoMetadataForPath = (pathname = '/', locale = 'en') => {
  const lang = locale === 'id' ? 'id' : 'en'
  const copyMap = SECTION_SEO[lang]
  const cleanPath = normalizePath(pathname)

  const skillSlug = parseSkillSlugFromPath(cleanPath)
  if (skillSlug) {
    const rawSkill = aiSkills.find((item) => item.slug === skillSlug)
    const skill = rawSkill ? localizeSkill(rawSkill, lang) : null

    if (skill) {
      const canonical = `${SITE_URL}${buildSkillPath(skill.slug)}`
      const title = lang === 'id'
        ? `${skill.title} — Workflow SKILL.md | ${SITE_NAME}`
        : `${skill.title} — SKILL.md Workflow | ${SITE_NAME}`
      const description = `${skill.tagline} ${lang === 'id'
        ? `Kompatibel dengan ${skill.compatibleWith.join(', ')}. Salin atau unduh panduan SKILL.md lengkap.`
        : `Compatible with ${skill.compatibleWith.join(', ')}. Copy or download the full SKILL.md specification.`}`

      return {
        path: buildSkillPath(skill.slug),
        title,
        description,
        canonical,
        ogType: 'article',
        heading: skill.title,
        summary: skill.tagline,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildWebsiteNode(),
            buildPersonNode(),
            buildBreadcrumbNode([
              { name: lang === 'id' ? 'Beranda' : 'Home', url: `${SITE_URL}/` },
              { name: 'AI Skills', url: `${SITE_URL}/skills` },
              { name: skill.title, url: canonical }
            ]),
            {
              '@type': 'TechArticle',
              headline: skill.title,
              description: skill.tagline,
              url: canonical,
              author: { '@id': `${SITE_URL}/#person` },
              keywords: Array.isArray(skill.tags) ? skill.tags.join(', ') : skill.category,
              about: skill.compatibleWith
            }
          ]
        }
      }
    }
  }

  const sectionId = parseSectionIdFromPath(cleanPath) || 'hero'
  const section = copyMap[sectionId] || copyMap.hero
  const canonical = section.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${section.path}`
  const graph = [buildWebsiteNode(), buildPersonNode()]

  if (section.path === '/' || section.path === '/skills') {
    graph.push(buildSkillsItemListNode())
  }

  if (section.path !== '/') {
    const breadcrumbLabels = {
      about: lang === 'id' ? 'Tentang' : 'About',
      projects: lang === 'id' ? 'Proyek' : 'Projects',
      playground: 'AI Skills',
      contact: lang === 'id' ? 'Kontak' : 'Contact'
    }
    graph.push(
      buildBreadcrumbNode([
        { name: lang === 'id' ? 'Beranda' : 'Home', url: `${SITE_URL}/` },
        { name: breadcrumbLabels[sectionId] || sectionId, url: canonical }
      ])
    )
  }

  return {
    path: section.path,
    title: section.title,
    description: section.description,
    canonical,
    ogType: 'website',
    heading: section.heading,
    summary: section.summary,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph
    }
  }
}

export const buildSitemapXml = (lastmod = new Date().toISOString().slice(0, 10)) => {
  const routes = getAllStaticRoutes()
  const entries = routes.map((route) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
    const priority = route === '/' ? '1.0' : route.startsWith('/skills/') ? '0.8' : '0.9'
    const changefreq = route.startsWith('/skills/') ? 'monthly' : 'weekly'
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>'
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    ''
  ].join('\n')
}

export const buildRobotsTxt = () => [
  'User-agent: *',
  'Allow: /',
  'Disallow: /api/',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  ''
].join('\n')
