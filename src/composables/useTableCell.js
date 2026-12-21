import { computed } from 'vue'
import { useMainStore } from '../store/index.js'

export function useTableCell(props, emit) {
  const store = useMainStore()
  const matches = cell => cell?.cx === props.cx && cell.cy === props.cy
  const selected = computed(() => matches(store.currentChecker))
  const highlighted = computed(() => store.tableHighlight.some(matches))
  const enabled = computed(() => !store.winner &&
    (highlighted.value || store.currentPlayer === props.figureType),
  )
  const label = computed(() => {
    const address = 'abcdefgh'[props.cx] + (8 - props.cy)
    const piece = ['', 'Белая шашка', 'Чёрная шашка'][props.figureType]
    return [address, piece, highlighted.value && 'Возможный ход'].filter(Boolean).join(', ')
  })

  function select() {
    if (!enabled.value) return
    const cell = { cx: props.cx, cy: props.cy }
    emit(highlighted.value ? 'moveChecker' : 'showWay', cell)
  }

  return { selected, highlighted, enabled, label, select }
}
