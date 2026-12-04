import assert from 'node:assert/strict'
import test from 'node:test'
import { aiSkills, skillCategories } from '../src/data/aiSkillsContent.js'
import {
  archiveProjects,
  featuredProjects,
  portfolioPositioning,
  toolGroups,
  verifiedCredentials
} from '../src/data/portfolioContent.js'
import { translations } from '../src/i18n/translations.js'
import {
  localizeCredential,
  localizePositioning,
  localizeProject,
  localizeSkill,
  localizeSkillCategories,
  localizeToolGroup,
  t
} from '../src/features/language/i18nUtils.js'

const collectLeafKeys = (node, prefix = '') => {
  if (Array.isArray(node)) {
    return [prefix]
  }
  if (node && typeof node === 'object') {
    return Object.keys(node).flatMap((key) =>
      collectLeafKeys(node[key], prefix ? `${prefix}.${key}` : key)
    )
  }
  return [prefix]
}

test('translations.en and translations.id have full deep key parity and valid non-empty values', () => {
  const enKeys = collectLeafKeys(translations.en).sort()
  const idKeys = collectLeafKeys(translations.id).sort()
  assert.deepEqual(idKeys, enKeys)

  for (const key of enKeys) {
    const enVal = t('en', key)
    const idVal = t('id', key)
    assert.ok(enVal !== key, `Missing EN value for ${key}`)
    assert.ok(idVal !== key, `Missing ID value for ${key}`)
    if (Array.isArray(enVal)) {
      assert.ok(enVal.length > 0 && Array.isArray(idVal) && idVal.length === enVal.length, `Array mismatch at ${key}`)
    } else {
      assert.equal(typeof enVal, 'string')
      assert.equal(typeof idVal, 'string')
      assert.ok(enVal.trim().length > 0 && idVal.trim().length > 0, `Empty value at ${key}`)
    }
  }

  assert.equal(t('id', 'skills.resultCount', { shown: 3, total: 7 }), 'Menampilkan 3 dari 7 skill')
  assert.equal(t('fr', 'nav.home'), 'Home')
})

test('localizers translate portfolio positioning, projects, toolGroups, and distinct credentials in id', () => {
  const idPos = localizePositioning(portfolioPositioning, 'id')
  assert.notEqual(idPos.summary, portfolioPositioning.summary)
  assert.notEqual(idPos.about, portfolioPositioning.about)

  for (const project of [...featuredProjects, ...archiveProjects]) {
    const enProj = localizeProject(project, 'en')
    const idProj = localizeProject(project, 'id')
    assert.equal(enProj.summary, project.summary)
    assert.notEqual(idProj.summary, project.summary, `Missing ID summary translation for ${project.id}`)
  }

  for (const group of toolGroups) {
    const idGroup = localizeToolGroup(group, 'id')
    assert.notEqual(idGroup.explanation.purpose, group.explanation.purpose, `Missing ID translation for tool group ${group.id}`)
  }

  const localizedCreds = verifiedCredentials.map((cred) => localizeCredential(cred, 'id'))
  assert.equal(localizedCreds.length, 5)
  assert.notEqual(localizedCreds[3].title, localizedCreds[4].title)
  assert.notEqual(localizedCreds[3].description, verifiedCredentials[3].description)
  assert.notEqual(localizedCreds[4].description, verifiedCredentials[4].description)
})

test('localizeSkill translates UI/guide fields while keeping raw SKILL.md invariant across locales', () => {
  const idCats = localizeSkillCategories(skillCategories, 'id')
  assert.equal(idCats.length, skillCategories.length)
  assert.notEqual(idCats[0].label, skillCategories[0].label)

  for (const skill of aiSkills) {
    const enSkill = localizeSkill(skill, 'en')
    const idSkill = localizeSkill(skill, 'id')

    assert.strictEqual(enSkill.skillMarkdown, skill.skillMarkdown)
    assert.strictEqual(idSkill.skillMarkdown, skill.skillMarkdown)

    assert.notEqual(idSkill.tagline, skill.tagline, `Missing ID tagline for ${skill.slug}`)
    assert.match(enSkill.webChatGuide.geminiProNote, /Gemini Pro/i)
    assert.match(enSkill.webChatGuide.geminiProNote, /Task/i)
    assert.match(idSkill.webChatGuide.geminiProNote, /Gemini Pro/i)
    assert.match(idSkill.webChatGuide.geminiProNote, /Task/i)
    assert.notEqual(idSkill.webChatGuide.geminiProNote, enSkill.webChatGuide.geminiProNote)
  }
})
