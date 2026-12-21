import { useUserStore } from '../store/user.js'

export function useTakeEnemy(table, from, to) {
  if (Math.abs(to.cx - from.cx) !== 2) return

  const cx = (from.cx + to.cx) / 2
  const cy = (from.cy + to.cy) / 2
  table[cy][cx] = 0
  useUserStore().addPoint(table[from.cy][from.cx])
}
