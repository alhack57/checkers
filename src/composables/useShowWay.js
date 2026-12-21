import { useMainStore } from '../store/index.js'
import { useFindWays } from './useFindWays.js'

export function useShowWay(cell) {
  const store = useMainStore()
  if (store.winner || store.table[cell.cy][cell.cx] !== store.currentPlayer) return

  const current = store.currentChecker
  if (current?.cx === cell.cx && current.cy === cell.cy) {
    store.clearSelection()
    return
  }
  store.currentChecker = cell
  store.tableHighlight = useFindWays(store.table, cell)
}
