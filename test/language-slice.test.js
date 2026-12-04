import assert from 'node:assert/strict'
import test from 'node:test'
import reducer, {
  LANGUAGE_STORAGE_KEY,
  getInitialLocale,
  normalizeLocale,
  setLocale,
  toggleLocale
} from '../src/features/language/languageSlice.js'

test('normalizes supported locales and reads initial locale safely from storage', () => {
  assert.equal(LANGUAGE_STORAGE_KEY, 'portfolio-language')
  assert.equal(normalizeLocale('id'), 'id')
  assert.equal(normalizeLocale('EN'), 'en')
  assert.equal(normalizeLocale('fr'), 'en')
  assert.equal(normalizeLocale(null), 'en')

  assert.equal(getInitialLocale({ getItem: () => 'id' }), 'id')
  assert.equal(getInitialLocale({ getItem: () => 'invalid' }), 'en')
  assert.equal(getInitialLocale({ getItem() { throw new Error('blocked') } }), 'en')
  assert.equal(getInitialLocale(null), 'en')
})

test('languageSlice defaults to en, updates via setLocale, ignores invalid values, and toggles en <-> id', () => {
  let state = reducer(undefined, { type: '@@INIT' })
  assert.deepEqual(state, { locale: 'en' })

  state = reducer(state, setLocale('id'))
  assert.equal(state.locale, 'id')

  state = reducer(state, setLocale('fr'))
  assert.equal(state.locale, 'en')

  state = reducer(state, toggleLocale())
  assert.equal(state.locale, 'id')

  state = reducer(state, toggleLocale())
  assert.equal(state.locale, 'en')
})
