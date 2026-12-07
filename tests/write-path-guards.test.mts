// Static guards against known unsafe patterns, not database integration tests.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const corral = readFileSync(new URL('../app/dashboard/corral/page.tsx', import.meta.url), 'utf8')
const herd = readFileSync(new URL('../app/dashboard/herd/page.tsx', import.meta.url), 'utf8')
test('CD-008: corral must not manually overwrite trigger-managed current weight', () => {
  assert.doesNotMatch(corral, /\.from\(['"]cattle['"]\)\s+as any\)\.update\(\{\s*weight_kg:/)
})
test('CD-008: corral must not decrement semen using stale client balance', () => {
  assert.doesNotMatch(corral, /dose_count\s*:\s*selectedSemen\.dose_count\s*-/)
})
test('CD-012: bulk registration must not separately insert initial weighing after animal creation', () => {
  assert.doesNotMatch(herd, /const animalId = \(newAnimal as any\)\.id[\s\S]*?\.from\(['"]weighings['"]\)\s+as any\)\.insert/)
})
