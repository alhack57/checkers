<script setup>
import { storeToRefs } from 'pinia'
import { useMainStore } from '../store/index.js'
import { useShowWay } from '../composables/useShowWay.js'
import { useMoveChecker } from '../composables/useMoveChecker.js'
import TableCell from './TableCell.vue'

const { table } = storeToRefs(useMainStore())
</script>

<template>
  <section class="board" aria-label="Игровая доска">
    <div v-for="side in ['left', 'right']" :key="side" class="board__ranks"
      :class="'board__ranks--' + side" aria-hidden="true">
      <span v-for="i in 8" :key="i">{{ 9 - i }}</span>
    </div>
    <div v-for="side in ['top', 'bottom']" :key="side" class="board__files"
      :class="'board__files--' + side" aria-hidden="true">
      <span v-for="letter in 'abcdefgh'" :key="letter">{{ letter }}</span>
    </div>
    <div class="board__cells">
      <template v-for="(row, cy) in table" :key="cy">
        <TableCell
          v-for="(figureType, cx) in row"
          :key="cx"
          :cx="cx"
          :cy="cy"
          :figure-type="figureType"
          @show-way="useShowWay"
          @move-checker="useMoveChecker"
        />
      </template>
    </div>
  </section>
</template>

<style lang="less">
.board {
  --rim: 4%;
  grid-area: board;
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  align-self: center;
  border-radius: 2.2%;
  color: #f0d7bf;
  background: linear-gradient(140deg, #714938, #503025);
  box-shadow: 0 5px 0 #39251e, 0 15px 28px -10px #5e433958;
  font: 500 clamp(10px, 1.4vw, 14px) Georgia, serif;

  &__cells {
    position: absolute;
    inset: var(--rim);
    display: grid;
    grid-template: repeat(8, 1fr) / repeat(8, 1fr);
    box-shadow: 0 0 0 2px #3c211a;
  }

  &__ranks, &__files {
    position: absolute;
    display: grid;
    place-items: center;
  }

  &__ranks {
    top: var(--rim);
    bottom: var(--rim);
    width: var(--rim);
    grid-template-rows: repeat(8, 1fr);
    &--left { left: 0; }
    &--right { right: 0; }
  }

  &__files {
    left: var(--rim);
    right: var(--rim);
    height: var(--rim);
    grid-template-columns: repeat(8, 1fr);
    &--top { top: 0; }
    &--bottom { bottom: 0; }
  }
}
</style>
