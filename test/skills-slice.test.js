import assert from 'node:assert/strict'
import test from 'node:test'
import reducer, {
  clearActiveSkill,
  resetFilters,
  setActiveCategory,
  setActiveDetailTab,
  setActiveSkillSlug,
  setActiveUsageMode,
  setSearchQuery
} from '../src/features/skills/skillsSlice.js'

test('manages category, search query, active skill slug, usage mode, and resets tab/mode when switching skills', () => {
  let state = reducer(undefined, { type: '@@INIT' })
  assert.deepEqual(state, {
    activeCategory: 'all',
    searchQuery: '',
    activeSkillSlug: null,
    activeDetailTab: 'guide',
    activeUsageMode: 'coding-agent'
  })

  state = reducer(state, setActiveCategory('creative-media'))
  state = reducer(state, setSearchQuery('lyric'))
  state = reducer(state, setActiveSkillSlug('vscode-lyric-dj-studio'))
  state = reducer(state, setActiveDetailTab('example'))
  state = reducer(state, setActiveUsageMode('web-chat'))
  assert.equal(state.activeDetailTab, 'example')
  assert.equal(state.activeUsageMode, 'web-chat')

  state = reducer(state, setActiveSkillSlug('prompt-guardrails'))
  assert.equal(state.activeSkillSlug, 'prompt-guardrails')
  assert.equal(state.activeDetailTab, 'guide')
  assert.equal(state.activeUsageMode, 'coding-agent')

  state = reducer(state, setActiveUsageMode('web-chat'))
  state = reducer(state, clearActiveSkill())
  assert.equal(state.activeSkillSlug, null)
  assert.equal(state.activeDetailTab, 'guide')
  assert.equal(state.activeUsageMode, 'coding-agent')

  state = reducer(state, resetFilters())
  assert.equal(state.activeCategory, 'all')
  assert.equal(state.searchQuery, '')
})
