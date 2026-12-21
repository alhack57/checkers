<script setup>
import { useTableCell } from '../composables/useTableCell.js'

const props = defineProps({
  cx: { type: Number, required: true },
  cy: { type: Number, required: true },
  figureType: { type: Number, required: true },
})
const emit = defineEmits(['showWay', 'moveChecker'])
const { selected, highlighted, enabled, label, select } = useTableCell(props, emit)
</script>

<template>
  <button
    type="button"
    class="cell"
    :class="{
      'cell--dark': (cx + cy) % 2,
      'cell--selected': selected,
      'cell--highlighted': highlighted,
    }"
    :disabled="!enabled"
    :aria-label="label"
    :aria-pressed="selected"
    @click="select"
  >
    <span v-if="figureType" class="piece" :class="{ 'piece--black': figureType === 2 }"></span>
  </button>
</template>

<style lang="less">
.cell {
  padding: 0;
  border: 0;
  display: grid;
  place-items: center;
  background: @light;
  opacity: 1;

  &--dark {
    background: @brown;
  }

  &:enabled {
    cursor: pointer;
  }

  &:focus-visible {
    outline: 3px solid @pine;
    outline-offset: -3px;
  }

  .piece {
    width: 78%;
    transition: transform 140ms;
  }

  &:enabled:hover .piece {
    transform: translateY(-4%);
  }

  &--selected {
    background: #799364;
    box-shadow: inset 0 0 0 3px @green;
  }

  &--highlighted::before {
    content: '';
    width: 30%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: @green;
    box-shadow: 0 0 0 4px fade(@pine, 20%);
  }
}
</style>
