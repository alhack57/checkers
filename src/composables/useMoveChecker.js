import { useMainStore } from '../store/index.js'
import { hasMoves } from './useFindWays.js'
import { useTakeEnemy } from './useTakeEnemy.js'

export function useMoveChecker(to) {
  const store = useMainStore()
  const from = store.currentChecker
  if (!from || store.winner) return
  if (!store.tableHighlight.some(cell => cell.cx === to.cx && cell.cy === to.cy)) return

  const { table, currentPlayer } = store
  useTakeEnemy(table, from, to)
  table[to.cy][to.cx] = currentPlayer
  table[from.cy][from.cx] = 0
  store.clearSelection()
  store.changePlayer()

  if (!hasMoves(table, store.currentPlayer)) store.winner = currentPlayer
}
