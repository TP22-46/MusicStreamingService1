import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  getPageWindow,
  normalizePokemonKey,
  toPokemonSummary,
  togglePicked,
  decodePicked,
} from './poke-logic.mjs'

test('неполная страница и пустой список', () => {
  assert.deepEqual(getPageWindow(24, 3), { from: 25, to: 27 })
  assert.deepEqual(getPageWindow(24, 0), { from: 0, to: 0 })
})

test('нормализация имени и ID', () => {
  assert.equal(normalizePokemonKey(' PIKACHU '), 'pikachu')
  assert.equal(normalizePokemonKey('025'), '25')
  assert.equal(normalizePokemonKey('mr-mime'), 'mr-mime')
  for (const raw of ['', 'mr mime', '0', '99999999999999999']) {
    assert.equal(normalizePokemonKey(raw), null)
  }
})

test('сводка сохраняет нулевой HP и сортирует копию типов', () => {
  const raw = {
    id: 17,
    name: 'example',
    types: [
      { slot: 2, type: { name: 'flying' } },
      { slot: 1, type: { name: 'normal' } },
    ],
    stats: [
      { base_stat: 50, stat: { name: 'speed' } },
      { base_stat: 0, stat: { name: 'hp' } },
    ],
  }
  const before = structuredClone(raw)
  assert.deepEqual(toPokemonSummary(raw), {
    id: 17, name: 'example', types: ['normal', 'flying'], hp: 0,
  })
  assert.deepEqual(raw, before)
  assert.equal(toPokemonSummary({ ...raw, stats: [] }).hp, null)
})

test('лимит и удаление в заполненной подборке', () => {
  const ids = [25, 1, 4]
  assert.deepEqual(togglePicked(ids, 7, 3), { ids: [25, 1, 4], status: 'full' })
  assert.deepEqual(togglePicked(ids, 1, 3), { ids: [25, 4], status: 'removed' })
  assert.deepEqual(togglePicked([25, 4], 7, 3), { ids: [25, 4, 7], status: 'added' })
  assert.deepEqual(ids, [25, 1, 4])
})

test('восстановление только валидных уникальных ID', () => {
  assert.deepEqual(decodePicked(null, 3), [])
  assert.deepEqual(decodePicked('{broken', 3), [])
  assert.deepEqual(decodePicked('{"version":3,"ids":[25]}', 3), [])
  assert.deepEqual(decodePicked('{"version":1,"ids":25}', 3), [])
  assert.deepEqual(
    decodePicked('{"version":1,"ids":[25,25,"1",-2,4,7,9]}', 3),
    [25, 4, 7],
  )
})