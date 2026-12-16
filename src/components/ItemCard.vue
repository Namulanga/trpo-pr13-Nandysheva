<template>
  <tr
    class="table-row"
    :class="{ selected: isSelected }"
    @click="emit('select', item.id)"
  >
    <td class="col-title">
      <span class="item-id">#{{ item.id }}</span>
      <span class="item-name">{{ item.title }}</span>
    </td>
    <td class="col-status">
      <span class="status-link" :class="statusClass">
        {{ statusText }}
      </span>
    </td>
    <td class="col-actions" @click.stop>
      <button type="button" class="btn-mini" @click="emit('toggle', item.id)">
        Изменить
      </button>
      <button type="button" class="btn-mini btn-del" @click="emit('remove', item.id)">
        Удалить
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['select', 'remove', 'toggle']);

const statusText = computed(() => {
  if (props.item.statusMissing) {
    return 'без статуса';
  }
  return props.item.active ? 'проверен (активен)' : 'неактивен';
});

const statusClass = computed(() => {
  if (props.item.statusMissing) {
    return 'text-warn';
  }
  return props.item.active ? 'text-blue' : 'text-muted';
});
</script>