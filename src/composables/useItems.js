import { ref, computed } from 'vue';
import rawItems from '../data/items.json';
import rawEdgeCases from '../data/edge_cases.json';

export function useItems() {
  const items = ref([]);
  const currentFilter = ref('all');
  const isLoading = ref(true);
  const errorMessage = ref('');
  const selectedId = ref(null);
  const activeEdgeCase = ref('default');

  const filters = ref([
    { id: 'all', title: 'Все' },
    { id: 'active', title: 'Активные' },
    { id: 'inactive', title: 'Неактивные' }
  ]);

  const edgeCases = ref(rawEdgeCases);

  function normalizeItem(raw, fallbackId = 1) {
    return {
      id: raw.id ?? fallbackId,
      title: raw.title || 'Без названия',
      active: typeof raw.active === 'boolean' ? raw.active : false,
      statusMissing: typeof raw.active !== 'boolean'
    };
  }

  function loadInitialItems() {
    isLoading.value = true;
    errorMessage.value = '';
    activeEdgeCase.value = 'default';

    setTimeout(() => {
      items.value = rawItems.map((item, idx) => normalizeItem(item, idx + 1));
      isLoading.value = false;
    }, 200);
  }

  const filteredItems = computed(() => {
    if (currentFilter.value === 'active') {
      return items.value.filter((item) => item.active === true);
    }
    if (currentFilter.value === 'inactive') {
      return items.value.filter((item) => item.active === false);
    }
    return items.value;
  });

  const totalCount = computed(() => items.value.length);
  const filteredCount = computed(() => filteredItems.value.length);

  function setFilter(filterId) {
    currentFilter.value = filterId;
  }

  function selectItem(id) {
    selectedId.value = selectedId.value === id ? null : id;
  }

  function removeItem(id) {
    items.value = items.value.filter((item) => item.id !== id);
    if (selectedId.value === id) {
      selectedId.value = null;
    }
  }

  function toggleItemActive(id) {
    const target = items.value.find((item) => item.id === id);
    if (target) {
      target.active = !target.active;
      target.statusMissing = false;
    }
  }

  function addItem(title, active = true) {
    const nextId = items.value.length > 0
      ? Math.max(...items.value.map((i) => i.id)) + 1
      : 1;

    items.value.unshift({
      id: nextId,
      title,
      active: Boolean(active),
      statusMissing: false
    });
    errorMessage.value = '';
    isLoading.value = false;
  }

  function applyEdgeCase(caseObj) {
    activeEdgeCase.value = caseObj.case;
    isLoading.value = false;
    errorMessage.value = '';
    selectedId.value = null;
    items.value = (caseObj.items || []).map((item, idx) => normalizeItem(item, idx + 1));
  }

  return {
    items,
    filters,
    edgeCases,
    currentFilter,
    activeEdgeCase,
    isLoading,
    errorMessage,
    selectedId,
    filteredItems,
    totalCount,
    filteredCount,
    loadInitialItems,
    setFilter,
    selectItem,
    removeItem,
    toggleItemActive,
    addItem,
    applyEdgeCase
  };
}
