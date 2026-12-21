<script setup>
defineProps({
  user: { type: Object, required: true },
  active: Boolean,
})
</script>

<template>
  <div class="player" :class="{ 'player--active': active }">
    <h2 class="player__name">
      <span class="piece" :class="{ 'piece--black': user.color === 2 }"></span>
      {{ user.name }}
    </h2>
    <strong class="player__score" :aria-label="'Взято шашек — ' + user.score">
      {{ user.score }}
    </strong>
    <div class="player__captured" aria-hidden="true">
      <span v-for="n in 12" :key="n" class="player__slot">
        <span v-if="n <= user.score" class="piece" :class="{ 'piece--black': user.color === 1 }"></span>
      </span>
    </div>
  </div>
</template>

<style lang="less">
.player {
  padding: 14px 20px 18px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 12px;
  border: 1px solid @line;
  border-radius: 16px;
  background: #fffcf5;

  &--active {
    color: @white;
    background: @pine;
    border-color: @pine;
  }

  &__name {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 18px;
    font-weight: 600;

    .piece {
      width: 27px;
    }
  }

  &__score {
    font: 600 34px Georgia, serif;
  }

  &__captured {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 5px;
  }

  &__slot {
    aspect-ratio: 1;
    border-radius: 50%;
    background: #ece9df;
    box-shadow: inset 0 1px 2px #0002;
  }

  &--active &__slot {
    background: #ffffff29;
  }

  @media (max-width: 760px) {
    padding: 10px 12px 12px;
    gap: 7px;
    border-radius: 10px;

    &__name {
      font-size: 15px;
      gap: 7px;
      .piece { width: 18px; }
    }

    &__score { font-size: 22px; }
    &__captured { gap: 2px; }
  }
}
</style>
