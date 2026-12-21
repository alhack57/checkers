import { useOnTable } from './useOnTable.js'
import { useMoveCalculate } from './useMoveCalculate.js'
import { useCanMove } from './useCanMove.js'

export function useFindWays(table, from) {
  if (!useOnTable(from) || !table[from.cy][from.cx]) return []

  const { cx, cy } = from
  const neighbors = [
    { cx: cx - 1, cy: cy - 1 },
    { cx: cx + 1, cy: cy - 1 },
    { cx: cx - 1, cy: cy + 1 },
    { cx: cx + 1, cy: cy + 1 },
  ]

  return neighbors
    .filter(useOnTable)
    .map(cell => useMoveCalculate(table, from, cell))
    .filter(cell => cell && useCanMove(table, cell))
}

export function hasMoves(table, player) {
  return table.some((row, cy) => row.some((color, cx) =>
    color === player && useFindWays(table, { cx, cy }).length > 0,
  ))
}
