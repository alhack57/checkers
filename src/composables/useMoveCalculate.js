import { useEditWay } from './useEditWay.js'

export function useMoveCalculate(table, from, neighbor) {
  const color = table[from.cy][from.cx]
  const other = table[neighbor.cy][neighbor.cx]
  const forward = color === 1 ? -1 : 1

  if (other === 0 && neighbor.cy - from.cy === forward) return neighbor
  if (other && other !== color) return useEditWay(from, neighbor)
  return null
}
