/* global URL, console */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { aiSkills } from '../src/data/aiSkillsContent.js'
import {
  buildRobotsTxt,
  buildSitemapXml,
  getAllStaticRoutes,
  getSeoMetadataForPath
} from '../src/features/seo/seoConfig.js'
import { buildSkillPath } from '../src/features/skills/skillRouter.js'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const publicDir = path.join(rootDir, 'public')
const distDir = path.join(rootDir, 'dist')

const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

const safeJsonLd = (jsonLd) => JSON.stringify(jsonLd, null, 2).replace(/<\//g, '<\\/')

const buildNoscriptBlock = (meta) => {
  const skillLinks = aiSkills
    .map((skill) => `          <li><a href="${escapeHtml(buildSkillPath(skill.slug))}">${escapeHtml(skill.title)}</a></li>`)
    .join('\n')

  return [
    '<noscript>',
    '    <main style="max-width:760px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;">',
    `      <h1>${escapeHtml(meta.heading)}</h1>`,
    `      <p>${escapeHtml(meta.summary)}</p>`,
    '      <nav aria-label="Primary sections">',
    '        <ul>',
    '          <li><a href="/">Home</a></li>',
    '          <li><a href="/about">About Ugi Sugiman Rahmatullah</a></li>',
    '          <li><a href="/projects">AI Systems &amp; Projects</a></li>',
    '          <li><a href="/skills">AI Skills Hub (SKILL.md)</a></li>',
    '          <li><a href="/contact">Contact</a></li>',
    skillLinks,
    '        </ul>',
    '      </nav>',
    '    </main>',
    '  </noscript>'
  ].join('\n')
}

const renderRouteHtml = (templateHtml, meta) => {
  const titleEsc = escapeHtml(meta.title)
  const descEsc = escapeHtml(meta.description)
  const canonicalEsc = escapeHtml(meta.canonical)
  const ogTypeEsc = escapeHtml(meta.ogType || 'website')
  const jsonLdStr = safeJsonLd(meta.jsonLd)

  let html = templateHtml
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descEsc}" />`
  )
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalEsc}" />`
  )
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogTypeEsc}" />`
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalEsc}" />`
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleEsc}" />`
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descEsc}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleEsc}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descEsc}" />`
  )
  html = html.replace(
    /<script\s+id="seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-jsonld" type="application/ld+json">\n${jsonLdStr}\n  </script>`
  )
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, buildNoscriptBlock(meta))

  return html
}

const robotsTxt = buildRobotsTxt()
const sitemapXml = buildSitemapXml()

mkdirSync(publicDir, { recursive: true })
writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8')
writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8')

const distIndexPath = path.join(distDir, 'index.html')
if (existsSync(distIndexPath)) {
  const templateHtml = readFileSync(distIndexPath, 'utf8')
  writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8')
  writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

  const routes = getAllStaticRoutes()
  for (const route of routes) {
    const meta = getSeoMetadataForPath(route, 'en')
    const rendered = renderRouteHtml(templateHtml, meta)
    const outFile = route === '/'
      ? distIndexPath
      : path.join(distDir, route.replace(/^\//, ''), 'index.html')

    mkdirSync(path.dirname(outFile), { recursive: true })
    writeFileSync(outFile, rendered, 'utf8')
  }

  console.log(`Generated SEO artifacts & prerendered ${routes.length} routes in dist/`)
} else {
  console.log('Generated public/robots.txt and public/sitemap.xml (dist/index.html not present)')
}
