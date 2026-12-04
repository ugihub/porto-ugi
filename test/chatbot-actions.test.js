import assert from 'node:assert/strict'
import test from 'node:test'
import { parseActions } from '../src/features/chatbot/actions.js'

test('chatbot action parser extracts navigate and hyphenated skill action tags', () => {
  const result = parseActions('Open the DJ skill guide. [ACTION:navigate:playground] [ACTION:skill:vscode-lyric-dj-studio]')
  assert.equal(result.cleanText, 'Open the DJ skill guide.')
  assert.deepEqual(result.actions, [
    { type: 'navigate', target: 'playground' },
    { type: 'skill', target: 'vscode-lyric-dj-studio' }
  ])
})
