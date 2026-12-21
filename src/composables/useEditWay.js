export function useEditWay(from, neighbor) {
  return {
    cx: neighbor.cx + (neighbor.cx - from.cx),
    cy: neighbor.cy + (neighbor.cy - from.cy),
  }
}
