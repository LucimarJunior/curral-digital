// Testes sintéticos do parser, sem rede ou banco.
// Executar na raiz, após npm ci: node --experimental-strip-types --test tests/trutest-parser.test.mts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseTruTestCsv } from '../lib/trutest-import.ts'

const header = 'IDE;IDV;Peso;Data;Hora;GMD;GPV;Classificar'
const parse = (...rows: string[]) => parseTruTestCsv([header, ...rows].join('\n'))
test('preserva zeros e precisão do IDE, peso decimal e campos opcionais', () => {
  const r = parse('0009007199254740993;0007;302,5;2026-10-01;08:30;0,5;12,5;A')
  assert.deepEqual(r.errors, [])
  assert.equal(r.rows.length, 1)
  assert.equal(r.rows[0].electronicId, '0009007199254740993')
  assert.equal(r.rows[0].visualId, '0007')
  assert.equal(r.rows[0].weightKg, 302.5)
  assert.equal(r.rows[0].gmd, 0.5)
  assert.equal(r.rows[0].gpv, 12.5)
  assert.equal(r.rows[0].classification, 'A')
})
test('rejeita IDE duplicado após normalização', () => {
  const r = parse('123;1;300;2026-10-01;08:30;;;', '1 23;2;310;2026-10-02;08:30;;;')
  assert.equal(r.rows.length, 1)
  assert.ok(r.errors.some(e => e.includes('repetido')))
})
test('rejeita peso inválido, data impossível, hora inválida e IDE não numérico', () => {
  for (const row of ['123;1;0;2026-10-01;08:30;;;','123;1;3001;2026-10-01;08:30;;;','123;1;300;2026-02-30;08:30;;;','123;1;300;2026-10-01;24:00;;;','ABC;1;300;2026-10-01;08:30;;;']) {
    const r = parse(row)
    assert.equal(r.rows.length, 0, row)
    assert.ok(r.errors.length > 0, row)
  }
})
test('rejeita ausência de coluna obrigatória', () => {
  const r = parseTruTestCsv('IDE;Peso;Data\n123;300;2026-10-01')
  assert.equal(r.rows.length, 0)
  assert.ok(r.errors.some(e => e.includes('Hora')))
})
test('IDV ausente e métrica inválida geram aviso, não inventam valores', () => {
  const r = parse('123;;300;2026-10-01;08:30;abc;;')
  assert.deepEqual(r.errors, [])
  assert.equal(r.rows[0].visualId, null)
  assert.equal(r.rows[0].gmd, null)
  assert.equal(r.warnings.length, 2)
})
