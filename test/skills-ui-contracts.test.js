import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (relPath) => readFileSync(path.join(root, relPath), 'utf8')

test('Playground.css supports light-theme mode contrast without hardcoded light-gray text', () => {
  const css = read('src/sections/Playground/Playground.css')
  assert.match(css, /:root\[data-theme-mode='light'\]/)
  assert.doesNotMatch(css, /color:\s*#(?:b8b8b8|c4c4c4|d0d0d0|d8d8d8|9e9e9e)/i)
})

test('Playground search clear button meets 44px tap target and hides native search cancel icon', () => {
  const css = read('src/sections/Playground/Playground.css')
  assert.match(css, /::-webkit-search-cancel-button/)
  assert.match(css, /\.skills-search-clear\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px;/s)
})

test('Footer accepts onNavigateSection from App so section links work from /skills/:slug', () => {
  const app = read('src/App.jsx')
  const footer = read('src/components/Footer/Footer.jsx')
  assert.match(app, /<Footer\s+onNavigateSection=\{navigateHome\}/)
  assert.match(footer, /onNavigateSection/)
})

test('Projects tabs expose data-tab-id so AIChatbot tab switching stays locale-independent', () => {
  const projects = read('src/sections/Projects/Projects.jsx')
  const chatbot = read('src/components/AIChatbot/AIChatbot.jsx')
  assert.match(projects, /data-tab-id=\{tab\.id\}/)
  assert.match(chatbot, /data-tab-id/)
})

test('Navigation renders EN/ID language switcher only in the top bar and not inside mobile menu list', () => {
  const navJsx = read('src/components/Navigation/Navigation.jsx')
  const navCss = read('src/components/Navigation/Navigation.css')
  assert.doesNotMatch(navJsx, /mobile-lang-row|lang-switcher--mobile/)
  assert.equal((navJsx.match(/<LanguageSwitcher\b/g) || []).length, 1)
  assert.doesNotMatch(navCss, /\.mobile-lang-row\b|\.lang-switcher--mobile\b/)
})

test('Playground.css provides mobile layout containment, horizontal scrollable filter pills, and stacked detail actions', () => {
  const css = read('src/sections/Playground/Playground.css')
  assert.match(css, /min-width:\s*0;/)

  const mobileMarker = '@media (max-width: 679px)'
  const mobileIndex = css.indexOf(mobileMarker)
  assert.ok(mobileIndex !== -1, 'Expected @media (max-width: 679px) block in Playground.css')
  const mobileCss = css.slice(mobileIndex)

  assert.match(mobileCss, /\.skills-filter-group\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;/s)
  assert.match(mobileCss, /\.skills-search-box\s*\{[^}]*width:\s*100%;[^}]*max-width:\s*none;/s)
  assert.match(mobileCss, /\.detail-tablist\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;/s)
  assert.match(mobileCss, /\.skill-detail-actions\s*\{[^}]*flex-direction:\s*column;/s)
})

test('SkillCard and SkillDetailPage wire up 9:16 pixelated WebP demo preview and Vercel excludes media/', () => {
  const card = read('src/sections/Playground/components/SkillCard.jsx')
  const detail = read('src/sections/Playground/SkillDetailPage.jsx')
  const css = read('src/sections/Playground/Playground.css')
  const vercel = read('vercel.json')

  assert.match(card, /skill-card-preview/)
  assert.match(card, /skill\.demoMedia/)
  assert.match(detail, /skill-detail-media/)
  assert.match(detail, /skill-demo-frame/)
  assert.match(css, /\.skill-card-preview-frame[\s\S]*aspect-ratio:\s*9\s*\/\s*16;/)
  assert.match(css, /\.skill-demo-frame[\s\S]*aspect-ratio:\s*9\s*\/\s*16;/)
  assert.match(css, /\.skill-demo-img\.is-pixelated[\s\S]*image-rendering:\s*pixelated;/)
  assert.match(vercel, /media\//)
})
