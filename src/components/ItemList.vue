<template>
  <div class="table-wrapper">
    <table class="data-table">
      <thead>
        <tr>
          <th>Элемент</th>
          <th>Состояние</th>
          <th class="th-right">Действия</th>
        </tr>
      </thead>
      <tbody>
        <ItemCard
          v-for="item in items"
          :key="item.id"
          :item="item"
          :is-selected="item.id === selectedId"
          @select="emit('select', $event)"
          @remove="emit('remove', $event)"
          @toggle="emit('toggle', $event)"
        />
      </tbody>
    </table>
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue';

defineProps({
  items: {
    type: Array,
    required: true
  },
  selectedId: {
    type: Number,
    default: null
  }
});

const emit = defineEmits(['select', 'remove', 'toggle']);
</script>
