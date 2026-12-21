import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const userWhite = ref({ name: 'Белые', color: 1, score: 0 })
  const userBlack = ref({ name: 'Чёрные', color: 2, score: 0 })

  function addPoint(player) {
    const user = player === 1 ? userWhite.value : userBlack.value
    user.score++
  }

  function reset() {
    userWhite.value.score = 0
    userBlack.value.score = 0
  }

  return { userWhite, userBlack, addPoint, reset }
})
