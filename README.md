# Практическая работа №13. Vue 3. Переход с Options API на Composition API

**Дисциплина:** Технологии разработки программного обеспечения (ТРПО)  
**Результат работы:** Одностраничное Vue 3 приложение (каталог элементов), переведённое с Options API на Composition API (`<script setup>`). Повторно используемая реактивная логика работы со списком, фильтрацией и граничными случаями вынесена в отдельный composable `useItems`.

---

## Требования к окружению и запуск проекта

Для локального запуска требуется **Node.js** (версии 18.3 и выше) и менеджер пакетов **npm**.

### Инструкция по чистому запуску
1. Клонируйте репозиторий и перейдите в директорию проекта:
   ```bash
   git clone <URL_ВАШЕГО_РЕПОЗИТОРИЯ>
   cd trpo-pr13-Nandysheva
   ```
2. Переключитесь на ветку с реализацией на Composition API:
   ```bash
   git checkout composition-api
   ```
3. Установите зависимости:
   ```bash
   npm install
   ```
4. Запустите приложение в режиме разработки:
   ```bash
   npm run dev
   ```
5. Проверьте сборку для production:
   ```bash
   npm run build
   ```

---

## Структура проекта

```text
trpo-pr13-Nandysheva/
├── src/
│   ├── assets/
│   │   └── main.css             # Стилизация интерфейса и таблицы элементов
│   ├── components/
│   │   ├── FilterPanel.vue      # Панель фильтрации (defineProps / defineEmits)
│   │   ├── ItemCard.vue         # Строка элемента в таблице (defineProps / defineEmits)
│   │   └── ItemList.vue         # Табличный список элементов («Элемент / Состояние»)
│   ├── composables/
│   │   └── useItems.js          # Вынесенная реактивная логика списка и dataset
│   ├── data/
│   │   ├── edge_cases.json      # Граничные сценарии (empty_list, missing_optional)
│   │   ├── items.json           # Исходный массив элементов (10 записей)
│   │   └── migration_map.csv    # Карта соответствия конструкций при миграции
│   ├── App.vue                  # Корневой компонент на <script setup>
│   └── main.js                  # Точка входа приложения
├── .gitignore
├── index.html
├── package.json
└── README.md
```

---
|