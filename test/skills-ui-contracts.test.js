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
