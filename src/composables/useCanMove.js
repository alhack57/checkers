import { useOnTable } from './useOnTable.js'

export function useCanMove(table, cell) {
  return useOnTable(cell) && table[cell.cy][cell.cx] === 0
}
