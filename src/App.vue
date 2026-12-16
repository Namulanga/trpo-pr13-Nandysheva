<template>
  <div class="page">
    <header class="topbar">
      <div class="topbar-inner">
        <span class="topbar-title">Практическая работа 13</span>
        <span class="topbar-tag">ТРПО</span>
      </div>
    </header>

    <main class="container">
      <!-- Верхняя большая карточка -->
      <section class="card hero-card">
        <span class="pill-badge">Composition API · script setup · useItems</span>
        <h1>Vue 3. Переход с Options API на Composition API</h1>
        <p class="muted">
          Визуальный ориентир результата. Основные данные берутся из dataset (items.json, edge_cases.json).
        </p>

        <div class="state-bar">
          <span class="state-label">Сценарии dataset:</span>
          <button
            type="button"
            :class="{ active: activeEdgeCase === 'default' }"
            @click="loadInitialItems"
          >
            items.json (10)
          </button>
          <button
            v-for="ec in edgeCases"
            :key="ec.case"
            type="button"
            :class="{ active: activeEdgeCase === ec.case }"
            @click="applyEdgeCase(ec)"
          >
            {{ ec.case }}
          </button>
        </div>
      </section>

      <!-- 3 карточки в ряд как на макете -->
      <section class="summary-grid">
        <div class="card summary-card">
          <h2>Структура</h2>
          <p class="accent-value">Composition API ({{ totalCount }})</p>
        </div>

        <div class="card summary-card">
          <h2>Данные</h2>
          <p class="accent-value">dataset ({{ filteredCount }} показаны)</p>
        </div>

        <div class="card summary-card">
          <h2>Проверка</h2>
          <p class="accent-value">
            {{ selectedId !== null ? `выбран #${selectedId}` : 'выполнена' }}
          </p>
        </div>
      </section>

      <!-- Панель фильтрации и добавления нового элемента -->
      <section class="card controls-card">
        <FilterPanel
          :filters="filters"
          :active-filter="currentFilter"
          @change-filter="setFilter"
        />

        <form class="task-form" @submit.prevent="handleAdd" novalidate>
          <div class="form-group">
            <input
              v-model="newTitle"
              type="text"
              placeholder="Название нового элемента..."
              :class="{ 'input-error': formError }"
            />
            <span v-if="formError" class="error-text">{{ formError }}</span>
          </div>

          <select v-model="newActive">
            <option :value="true">проверен (активен)</option>
            <option :value="false">неактивен</option>
          </select>

          <button type="submit" class="btn-primary">Добавить</button>
        </form>
      </section>

      <!-- Нижний карточный блок с таблицей Элемент / Состояние -->
      <section class="card table-card">
        <div v-if="isLoading" class="state-box">
          Загрузка данных из dataset...
        </div>

        <div v-else-if="errorMessage" class="state-box state-error">
          Ошибка: {{ errorMessage }}
        </div>

        <div v-else-if="filteredItems.length === 0" class="state-box">
          Список элементов пуст (empty_list).
        </div>

        <ItemList
          v-else
          :items="filteredItems"
          :selected-id="selectedId"
          @select="selectItem"
          @remove="removeItem"
          @toggle="toggleItemActive"
        />
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import FilterPanel from './components/FilterPanel.vue';
import ItemList from './components/ItemList.vue';
import { useItems } from './composables/useItems';

const {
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
} = useItems();

const newTitle = ref('');
const newActive = ref(true);
const formError = ref('');

function handleAdd() {
  const cleanTitle = newTitle.value.trim();
  if (!cleanTitle) {
    formError.value = 'Введите название элемента';
    return;
  }

  formError.value = '';
  addItem(cleanTitle, newActive.value);
  newTitle.value = '';
  newActive.value = true;
}

onMounted(() => {
  loadInitialItems();
});
</script>
