import { ref } from 'vue'
import { defineStore } from 'pinia'

function createTable() {
  return Array.from({ length: 8 }, (_, cy) =>
    Array.from({ length: 8 }, (_, cx) => {
      if ((cx + cy) % 2 === 0) return 0
      if (cy < 3) return 2
      if (cy > 4) return 1
      return 0
    }),
  )
}

export const useMainStore = defineStore('main', () => {
  const table = ref(createTable())
  const tableHighlight = ref([])
  const currentChecker = ref(null)
  const currentPlayer = ref(1)
  const winner = ref(null)

  function clearSelection() {
    tableHighlight.value = []
    currentChecker.value = null
  }

  function changePlayer() {
    currentPlayer.value = currentPlayer.value === 1 ? 2 : 1
  }

  function reset() {
    table.value = createTable()
    currentPlayer.value = 1
    winner.value = null
    clearSelection()
  }

  return {
    table, tableHighlight, currentChecker, currentPlayer, winner,
    clearSelection, changePlayer, reset,
  }
})
