import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { aiSkills, skillCategories } from '../src/data/aiSkillsContent.js'

const root = fileURLToPath(new URL('..', import.meta.url))

test('exports 6 categories and 8 unique valid curated skills', () => {
  assert.deepEqual(
    skillCategories.map((category) => category.id),
    ['all', 'creative-media', 'prompting', 'agent-workflows', 'rag-eval', 'quality-security']
  )
  assert.equal(aiSkills.length, 8)

  const validCategoryIds = new Set(skillCategories.filter((c) => c.id !== 'all').map((c) => c.id))
  const slugs = new Set()

  for (const skill of aiSkills) {
    assert.ok(skill.id && skill.slug && skill.id === skill.slug)
    assert.ok(!slugs.has(skill.slug), `Duplicate slug: ${skill.slug}`)
    slugs.add(skill.slug)
    assert.ok(validCategoryIds.has(skill.category), `Invalid category: ${skill.category}`)
    assert.ok(skill.compatibleWith.length > 0)
    assert.ok(skill.tags.length > 0)
    assert.ok(skill.prerequisites.length > 0)
    assert.ok(skill.usageSteps.length > 0)
    assert.ok(skill.workflowSpecs.length > 0)
    assert.ok(skill.examplePrompt.trim().length > 20)
    assert.match(skill.skillMarkdown, /^---\r?\nname:\s*.+\r?\ndescription:\s*.+/s)
    assert.ok(skill.webChatGuide, `Missing webChatGuide for ${skill.slug}`)
    assert.ok(skill.webChatGuide.platforms?.length > 0)
    assert.match(skill.webChatGuide.geminiProNote, /Task/i)
    assert.match(skill.webChatGuide.geminiProNote, /Pro/i)
    assert.ok(skill.webChatGuide.steps?.length >= 3)
  }
})

test('vscode-lyric-dj-studio captures required engines, dependencies, FX knobs, and quality gates', () => {
  const djSkill = aiSkills.find((skill) => skill.slug === 'vscode-lyric-dj-studio')
  assert.ok(djSkill)
  assert.equal(djSkill.featured, true)
  assert.equal(djSkill.category, 'creative-media')

  const combinedText = [
    JSON.stringify(djSkill.prerequisites),
    JSON.stringify(djSkill.usageSteps),
    JSON.stringify(djSkill.workflowSpecs),
    djSkill.skillMarkdown
  ].join('\n')

  for (const token of [
    'vscode-lyric-studio',
    'hyperframes',
    'remotion',
    'yt-dlp',
    'faster-whisper',
    'playwright',
    '1080x1920',
    'lint_choreography.js',
    'tiktok_prep.js',
    '#000000',
    'caretFlare',
    'Terminal Dive'
  ]) {
    assert.ok(combinedText.includes(token), `Missing required spec token: ${token}`)
  }
})

test('ps1-low-poly-video captures PS1 Three.js pipeline, visual modes, and WebP demo metadata', () => {
  const ps1Skill = aiSkills.find((skill) => skill.slug === 'ps1-low-poly-video')
  assert.ok(ps1Skill)
  assert.equal(ps1Skill.featured, true)
  assert.equal(ps1Skill.category, 'creative-media')
  assert.equal(ps1Skill.demoMedia?.type, 'webp')
  assert.equal(ps1Skill.demoMedia?.src, '/media/ps1-router-explainer.webp')
  assert.equal(ps1Skill.demoMedia?.aspect, '9/16')
  assert.ok(existsSync(path.join(root, 'public', 'media', 'ps1-router-explainer.webp')))

  const combinedText = [
    JSON.stringify(ps1Skill.prerequisites),
    JSON.stringify(ps1Skill.usageSteps),
    JSON.stringify(ps1Skill.workflowSpecs),
    ps1Skill.skillMarkdown
  ].join('\n')

  for (const token of [
    'three@0.149.0',
    '270 x 480',
    '64 x 64',
    'Bayer',
    'drawFrame',
    'faster-whisper',
    'Cutaway',
    'Diorama',
    'FFmpeg',
    'Chromium'
  ]) {
    assert.ok(combinedText.includes(token), `Missing required PS1 spec token: ${token}`)
  }
})
