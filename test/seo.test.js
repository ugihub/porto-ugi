import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { aiSkills } from '../src/data/aiSkillsContent.js'
import * as skillRouter from '../src/features/skills/skillRouter.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (relPath) => readFileSync(path.join(root, relPath), 'utf8')

test('skillRouter exposes section path builders and parsers for crawlable Sitelinks routes', () => {
  assert.equal(typeof skillRouter.buildSectionPath, 'function')
  assert.equal(typeof skillRouter.parseSectionIdFromPath, 'function')

  assert.equal(skillRouter.buildSectionPath('hero'), '/')
  assert.equal(skillRouter.buildSectionPath('about'), '/about')
  assert.equal(skillRouter.buildSectionPath('projects'), '/projects')
  assert.equal(skillRouter.buildSectionPath('playground'), '/skills')
  assert.equal(skillRouter.buildSectionPath('contact'), '/contact')

  assert.equal(skillRouter.parseSectionIdFromPath('/about'), 'about')
  assert.equal(skillRouter.parseSectionIdFromPath('/about/'), 'about')
  assert.equal(skillRouter.parseSectionIdFromPath('/projects'), 'projects')
  assert.equal(skillRouter.parseSectionIdFromPath('/skills'), 'playground')
  assert.equal(skillRouter.parseSectionIdFromPath('/contact'), 'contact')
  assert.equal(skillRouter.parseSectionIdFromPath('/'), null)
  assert.equal(skillRouter.parseSectionIdFromPath('/skills/prompt-guardrails'), null)
})

test('seoConfig generates unique route metadata, valid JSON-LD schemas, sitemap.xml, and robots.txt', async () => {
  const seo = await import('../src/features/seo/seoConfig.js')

  const staticRoutes = seo.getAllStaticRoutes()
  assert.equal(staticRoutes.length, 5 + aiSkills.length)
  assert.ok(staticRoutes.includes('/'))
  assert.ok(staticRoutes.includes('/about'))
  assert.ok(staticRoutes.includes('/projects'))
  assert.ok(staticRoutes.includes('/skills'))
  assert.ok(staticRoutes.includes('/contact'))
  for (const skill of aiSkills) {
    assert.ok(staticRoutes.includes(`/skills/${skill.slug}`))
  }

  const pathsToCheck = ['/', '/about', '/projects', '/skills', '/contact', '/skills/vscode-lyric-dj-studio']
  for (const locale of ['en', 'id']) {
    const titles = new Set()
    const descriptions = new Set()
    const canonicals = new Set()

    for (const routePath of pathsToCheck) {
      const meta = seo.getSeoMetadataForPath(routePath, locale)
      assert.ok(meta.title && meta.title.length >= 20)
      assert.ok(meta.description && meta.description.length >= 80)
      assert.ok(meta.canonical.startsWith('https://ugisugimanr.vercel.app'))
      assert.ok(Array.isArray(meta.jsonLd['@graph']))

      titles.add(meta.title)
      descriptions.add(meta.description)
      canonicals.add(meta.canonical)

      const types = meta.jsonLd['@graph'].map((node) => node['@type'])
      assert.ok(types.includes('WebSite'))
      assert.ok(types.includes('Person'))

      const webSite = meta.jsonLd['@graph'].find((node) => node['@type'] === 'WebSite')
      assert.equal(webSite.name, 'Ugi Sugiman Rahmatullah')

      const person = meta.jsonLd['@graph'].find((node) => node['@type'] === 'Person')
      assert.ok(person.sameAs.some((url) => url.includes('github.com/ugihub')))
      assert.ok(person.sameAs.some((url) => url.includes('linkedin.com/in/ugisugimanr')))
      assert.ok(person.sameAs.some((url) => url.includes('huggingface.co/Ugisr')))
      assert.ok(person.sameAs.some((url) => url.includes('instagram.com/ugisr_')))

      if (routePath !== '/') {
        assert.ok(types.includes('BreadcrumbList'))
      }
      if (routePath === '/skills/vscode-lyric-dj-studio') {
        assert.ok(types.includes('TechArticle'))
      }
    }

    assert.equal(titles.size, pathsToCheck.length)
    assert.equal(descriptions.size, pathsToCheck.length)
    assert.equal(canonicals.size, pathsToCheck.length)
  }

  const sitemap = seo.buildSitemapXml('2026-12-04')
  assert.match(sitemap, /<urlset/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/<\/loc>/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/about<\/loc>/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/projects<\/loc>/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/skills<\/loc>/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/contact<\/loc>/)
  assert.match(sitemap, /<loc>https:\/\/ugisugimanr\.vercel\.app\/skills\/vscode-lyric-dj-studio<\/loc>/)

  const robots = seo.buildRobotsTxt()
  assert.match(robots, /Disallow:\s*\/api\//)
  assert.match(robots, /Sitemap:\s*https:\/\/ugisugimanr\.vercel\.app\/sitemap\.xml/)
})

test('index.html, Navigation, and Footer satisfy SEO favicon, canonical, structured data, and crawlable links contracts', () => {
  const html = read('index.html')
  assert.match(html, /<link\s+rel="icon"\s+type="image\/png"\s+href="\/logo\.png"\s*\/?>/i)
  assert.doesNotMatch(html, /type="image\/svg\+xml"\s+href="\/logo\.png"/i)
  assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/ugisugimanr\.vercel\.app\/"\s*\/?>/i)
  assert.match(html, /property="og:site_name"/i)
  assert.match(html, /name="twitter:card"/i)
  assert.match(html, /type="application\/ld\+json"/i)
  assert.match(html, /X7POmdy8wXtjOkQhlHk3LM5JiAkOkS5wibTpkthYvSU/)

  const nav = read('src/components/Navigation/Navigation.jsx')
  assert.match(nav, /buildSectionPath/)
  assert.match(nav, /<motion\.a/)

  const footer = read('src/components/Footer/Footer.jsx')
  assert.match(footer, /buildSectionPath\('about'\)/)
  assert.match(footer, /buildSectionPath\('projects'\)/)
  assert.match(footer, /buildSectionPath\('playground'\)/)
  assert.match(footer, /buildSectionPath\('contact'\)/)
})
