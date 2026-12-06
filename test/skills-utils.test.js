import assert from 'node:assert/strict'
import test from 'node:test'
import { aiSkills } from '../src/data/aiSkillsContent.js'
import {
  buildInstallSnippet,
  buildSkillFilename,
  buildWebChatStarterPrompt,
  filterSkills,
  getRelatedSkills,
  getSkillBySlug
} from '../src/features/skills/skillsUtils.js'
import {
  buildSkillPath,
  parseSkillSlugFromPath,
  shouldHandleClientNavigation
} from '../src/features/skills/skillRouter.js'

test('filterSkills combines category and padded mixed-case query across title, tags, and agents', () => {
  const byCategory = filterSkills(aiSkills, { category: 'creative-media', query: '' })
  assert.deepEqual(byCategory.map((s) => s.slug), ['vscode-lyric-dj-studio', 'ps1-low-poly-video'])

  const byTagPadded = filterSkills(aiSkills, { category: 'all', query: '  TIKTOK  ' })
  assert.deepEqual(byTagPadded.map((s) => s.slug), ['vscode-lyric-dj-studio'])

  const combinedMiss = filterSkills(aiSkills, { category: 'prompting', query: 'tiktok' })
  assert.equal(combinedMiss.length, 0)
})

test('getSkillBySlug, getRelatedSkills, buildSkillFilename, and buildInstallSnippet return deterministic outputs', () => {
  const guard = getSkillBySlug(aiSkills, 'prompt-guardrails')
  assert.equal(guard?.slug, 'prompt-guardrails')
  assert.equal(getSkillBySlug(aiSkills, 'missing-slug'), null)

  const related = getRelatedSkills(aiSkills, guard, 3)
  assert.equal(related.length, 3)
  assert.ok(related.every((s) => s.slug !== 'prompt-guardrails'))

  assert.equal(buildSkillFilename(guard), 'prompt-guardrails-SKILL.md')
  assert.match(buildInstallSnippet(guard), /\.agents\/skills\/prompt-guardrails\/SKILL\.md/)

  const webPrompt = buildWebChatStarterPrompt(guard)
  assert.match(webPrompt, /Prompt Guardrails & Scope Lock/)
  assert.match(webPrompt, /---/)
  assert.ok(webPrompt.includes(guard.examplePrompt))
})

test('skillRouter parses /skills/:slug cleanly including trailing slash and rejects invalid paths', () => {
  assert.equal(parseSkillSlugFromPath('/skills/prompt-guardrails'), 'prompt-guardrails')
  assert.equal(parseSkillSlugFromPath('/skills/vscode-lyric-dj-studio/'), 'vscode-lyric-dj-studio')
  assert.equal(parseSkillSlugFromPath('/skills/'), null)
  assert.equal(parseSkillSlugFromPath('/skills'), null)
  assert.equal(parseSkillSlugFromPath('/'), null)
  assert.equal(parseSkillSlugFromPath('/projects'), null)
  assert.equal(buildSkillPath('prompt-guardrails'), '/skills/prompt-guardrails')

  assert.equal(shouldHandleClientNavigation({ button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }), true)
  assert.equal(shouldHandleClientNavigation({ button: 0, metaKey: true, ctrlKey: false, shiftKey: false, altKey: false }), false)
  assert.equal(shouldHandleClientNavigation({ button: 1, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }), false)
})
