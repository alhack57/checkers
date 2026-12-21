import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { useMainStore } from '../src/store/index.js'
import { useUserStore } from '../src/store/user.js'
import { useShowWay } from '../src/composables/useShowWay.js'
import { useMoveChecker } from '../src/composables/useMoveChecker.js'

beforeEach(() => {
  setActivePinia(createPinia())
})

test('На старте по 12 шашек, первые ходят белые', () => {
  const game = useMainStore()
  assert.equal(game.currentPlayer, 1)
  assert.equal(game.table.flat().filter(n => n === 1).length, 12)
  assert.equal(game.table.flat().filter(n => n === 2).length, 12)
  useShowWay({ cx: 1, cy: 2 })
  assert.equal(game.currentChecker, null)
  useShowWay({ cx: 0, cy: 5 })
  assert.deepEqual(game.tableHighlight, [{ cx: 1, cy: 4 }])
  useMoveChecker({ cx: 0, cy: 4 })
  assert.equal(game.currentPlayer, 1)
  assert.equal(game.table[5][0], 1)
  useShowWay({ cx: 0, cy: 5 })
  assert.equal(game.currentChecker, null)
  assert.deepEqual(game.tableHighlight, [])
})

test('Взятие, счёт, смена хода и сброс партии', () => {
  const game = useMainStore()
  const users = useUserStore()
  useShowWay({ cx: 2, cy: 5 })
  useMoveChecker({ cx: 3, cy: 4 })
  assert.equal(game.currentPlayer, 2)
  assert.equal(users.userWhite.score, 0)
  useShowWay({ cx: 5, cy: 2 })
  useMoveChecker({ cx: 4, cy: 3 })
  useShowWay({ cx: 3, cy: 4 })
  useMoveChecker({ cx: 5, cy: 2 })
  assert.equal(game.table[3][4], 0)
  assert.equal(game.table[2][5], 1)
  assert.equal(game.table[4][3], 0)
  assert.equal(game.currentPlayer, 2)
  assert.equal(users.userWhite.score, 1)
  assert.equal(users.userBlack.score, 0)
  assert.deepEqual(game.tableHighlight, [])
  assert.equal(game.currentChecker, null)
  assert.equal(game.winner, null)
  game.reset()
  users.reset()
  assert.equal(game.table[2][5], 2)
  assert.equal(users.userWhite.score, 0)
  assert.equal(game.currentPlayer, 1)
})

test('После взятия последней белой шашки побеждают чёрные', () => {
  const game = useMainStore()
  game.table.forEach(row => row.fill(0))
  game.currentPlayer = 2
  game.table[4][3] = 2
  game.table[3][2] = 1
  useShowWay({ cx: 3, cy: 4 })
  useMoveChecker({ cx: 1, cy: 2 })
  assert.equal(game.winner, 2)
  assert.equal(useUserStore().userBlack.score, 1)
  game.reset()
  assert.equal(game.winner, null)
})
