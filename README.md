# Каталог квартир

React-приложение для фильтрации квартир с мок-бэкендом на MSW.

## Стек

- **React 19** + **TypeScript**
- **Vite** — сборщик
- **PostCSS** (postcss-nested, autoprefixer) — стили в методологии **BEM**
- **MSW** — имитация API `GET /api/apartments`
- **rc-slider** — слайдеры для фильтров площади и этажа
- **Cypress** — E2E-тесты

## Возможности

- Фильтрация по количеству комнат (чекбоксы), площади и этажу (слайдеры), типу планировки и статусу сдачи (селекты)
- Debounce фильтров (350 мс) — запросы к API не отправляются на каждое движение слайдера
- Скользящее окно в списке квартир — рендер порциями по 9 карточек с подгрузкой при прокрутке
- Алиасы импортов `~/` → `src/` — пути не зависят от вложенности файла
- Карточки квартир с основной информацией
- Анимированный попап с деталями и галереей из 4 фото
- Адаптивная вёрстка от 375px

## Запуск

```bash
# Установка зависимостей
npm install

# Инициализация MSW service worker (выполнить один раз после install)
npx msw init public/ --save

# Режим разработки
npm run dev
```

Приложение откроется на [http://localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

## Тесты

```bash
# E2E-тесты (поднимает dev-сервер автоматически)
npm run test:e2e

# Интерактивный режим Cypress
npm run cy:open
```

## API (MSW)

```
GET /api/apartments?rooms=1,2&areaMin=30&areaMax=80&floorMin=1&floorMax=10&layoutType=euro&isDelivered=true
```

| Параметр      | Описание                     |
| ------------- | ---------------------------- |
| `rooms`       | Список комнат через запятую  |
| `areaMin`     | Минимальная площадь (м²)     |
| `areaMax`     | Максимальная площадь (м²)    |
| `floorMin`    | Минимальный этаж             |
| `floorMax`    | Максимальный этаж            |
| `layoutType`  | `studio`, `euro`, `standard` |
| `isDelivered` | `true` или `false`           |

1. MSW полностью имитирует реальный бэкенд.
2. Все фильтры работают через query-параметры.
3. Данные генерируются динамически в `src/mocks/handlers.ts`.
4. В production-режиме MSW автоматически отключается (service worker не регистрируется).

## Демо

Посмотреть работающее приложение можно по ссылке:  
**[https://tz-stroy-0-git-main-simons-projects-25d213da.vercel.app/](https://tz-stroy-0-git-main-simons-projects-25d213da.vercel.app/)**

## Структура

```
src/
├── api/           # Запросы к API
├── components/    # Filters, ApartmentCard, ApartmentPopup, ApartmentList
├── hooks/         # useApartments, useDebouncedValue, useSlidingWindow
├── mocks/         # MSW handlers и данные
├── styles/        # Глобальные стили (BEM)
├── types/         # TypeScript типы
└── utils/         # debounce, slidingWindow
```
