<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import CheckersTable from './components/CheckersTable.vue'
import UserInfo from './components/UserInfo.vue'
import { useMainStore } from './store/index.js'
import { useUserStore } from './store/user.js'

const game = useMainStore()
const players = useUserStore()
const { currentPlayer, winner, currentChecker, tableHighlight } = storeToRefs(game)
const { userWhite, userBlack } = storeToRefs(players)
const title = computed(() => {
  if (winner.value) return winner.value === 1 ? 'Белые победили' : 'Чёрные победили'
  return currentPlayer.value === 1 ? 'Ход белых' : 'Ход чёрных'
})
const hint = computed(() => {
  if (winner.value) return 'У соперника не осталось ходов.'
  if (!currentChecker.value) return 'Выберите свою шашку на доске.'
  if (!tableHighlight.value.length) return 'У этой шашки нет ходов. Выберите другую.'
  return 'Нажмите на клетку с зелёной меткой.'
})

function newGame() {
  game.reset()
  players.reset()
}
</script>

<template>
  <header class="header">
    <h1 class="header__title">
      <svg viewBox="0 0 40 40" width="36" height="36" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="28" cy="28" r="9" />
        <circle cx="12" cy="28" r="7" stroke="currentColor" stroke-width="3" fill="none" />
      </svg>
      Шашки
    </h1>
    <button type="button" class="header__restart" @click="newGame">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
        stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 4v6h6M3.3 10A9 9 0 1 1 4 16" />
      </svg>
      Новая игра
    </button>
  </header>

  <main class="game">
    <section class="game__turn" aria-live="polite">
      <h2>{{ title }}</h2>
      <p>{{ hint }}</p>
    </section>
    <div class="game__players">
      <UserInfo :user="userWhite" :active="(winner || currentPlayer) === 1" />
      <UserInfo :user="userBlack" :active="(winner || currentPlayer) === 2" />
    </div>
    <CheckersTable />
    <section class="game__rules">
      <h2>Как играть</h2>
      <p>Ходите по диагонали на одну клетку вперёд. Чтобы взять шашку, перепрыгните через неё вперёд или назад на свободную клетку.</p>
      <p>За каждую взятую шашку даётся одно очко. После хода очередь переходит к сопернику.</p>
    </section>
  </main>
</template>
