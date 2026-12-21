import test from 'node:test'
import assert from 'node:assert/strict'
import { hasMoves, useFindWays } from '../src/composables/useFindWays.js'

const emptyTable = () => Array.from({ length: 8 }, () => Array(8).fill(0))

test('Белые ходят вверх, чёрные вниз', () => {
  const table = emptyTable()
  const from = { cx: 3, cy: 4 }
  table[4][3] = 1
  assert.deepEqual(useFindWays(table, from), [{ cx: 2, cy: 3 }, { cx: 4, cy: 3 }])
  table[4][3] = 2
  assert.deepEqual(useFindWays(table, from), [{ cx: 2, cy: 5 }, { cx: 4, cy: 5 }])
})

test('Можно взять соперника по каждой из четырёх диагоналей', () => {
  const table = emptyTable()
  table[4][3] = 1
  table[3][2] = table[3][4] = table[5][2] = table[5][4] = 2
  assert.deepEqual(useFindWays(table, { cx: 3, cy: 4 }), [
    { cx: 1, cy: 2 }, { cx: 5, cy: 2 },
    { cx: 1, cy: 6 }, { cx: 5, cy: 6 },
  ])
})

test('Нельзя перепрыгнуть свою шашку или встать на занятую клетку', () => {
  const table = emptyTable()
  table[4][3] = table[3][2] = table[2][5] = 1
  table[3][4] = 2
  assert.deepEqual(useFindWays(table, { cx: 3, cy: 4 }), [])
})

test('Учитываются края доски и отсутствие ходов', () => {
  const table = emptyTable()
  table[0][7] = 1
  assert.equal(hasMoves(table, 1), false)
  assert.equal(hasMoves(table, 2), false)
  table[1][6] = 2
  assert.equal(hasMoves(table, 1), true)
  assert.deepEqual(useFindWays(table, { cx: 7, cy: 0 }), [{ cx: 5, cy: 2 }])
  assert.deepEqual(useFindWays(table, { cx: 6, cy: 1 }), [{ cx: 5, cy: 2 }, { cx: 7, cy: 2 }])
})
