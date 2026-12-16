<template>
  <div class="filter-panel">
    <button
      v-for="filter in filters"
      :key="filter.id"
      type="button"
      :class="{ active: activeFilter === filter.id }"
      @click="emit('change-filter', filter.id)"
    >
      {{ filter.title }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  filters: {
    type: Array,
    required: true
  },
  activeFilter: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['change-filter']);
</script>
