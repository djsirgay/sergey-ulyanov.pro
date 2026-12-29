import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8')

test('Work separates the A New Breath case study from the open meditation', () => {
  const work = read('work/index.html')
  assert.match(work, /href="\/case-studies\/a-new-breath\/"/)
  assert.match(work, /href="\/first-light\/">Visit the lake/)
  assert.match(read('first-light/index.html'), /A New Breath/)
})

test('Active portfolio and bilingual research links do not promote the archived demo', () => {
  for (const page of ['work/index.html','scripts/build-personal-site.py','research/index.html','research/i18n.js']) {
    assert.doesNotMatch(read(page), /insight[- ]cards|aistudio\.google\.com/i)
  }
  const research = read('research/index.html')
  assert.match(research, /href="https:\/\/sergey-ulyanov\.pro\/first-light\/"/)
  assert.match(research, /href="https:\/\/sergey-ulyanov\.pro\/palacio-study\/"/)
  assert.match(read('research/i18n.js'), /A New Breath · Медытацыя каля возера/)
})
