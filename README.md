![React Portfolio — React 19 · JavaScript · CSS](.github/project-cover.svg)

Портфолио с фильтрами по типу проекта и технологии. Посетитель может выбрать категорию, открыть работу в модальном окне и переключить тему.

## Компоненты

| Что посмотреть | Где искать |
| --- | --- |
| Фильтры и состояние страницы | [Main.js](src/Main.js) |
| Общая галерея и подборки | [AllGallery.js](src/AllGallery.js) · [OnePage.js](src/OnePage.js) · [ManyPages.js](src/ManyPages.js) |
| Просмотр работы | [ModalWindow.js](src/ModalWindow.js) |
| Светлая и тёмная темы | [Theme.js](src/Theme.js) · [Main.js](src/Main.js) |

Переключите тему и обновите страницу. Выбранное значение хранится в `localStorage`.

## Запуск

Установите Node.js и выполните в корне проекта

```bash
npm ci
npm start
```

Откройте [localhost:3000](http://localhost:3000). Для production-сборки выполните `npm run build`.

---

[← SavvyEM](https://github.com/SavvyEM)
