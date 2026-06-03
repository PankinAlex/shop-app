# 🛍️ MyShop — React PWA

Учебный проект по теме: **Экосистема React приложения. Безопасность в браузере, Cookie, LocalStorage, CORS, XSRF и Progressive Web App**

Преподаватель: Марк Садыков

---

## 🚀 Как запустить

npm install
npm start

Для проверки PWA и Service Worker:

npm run build
npx serve -s build

Открыть в браузере: http://localhost:3000

---

## 🔑 Тестовые данные для входа

Email: user@test.com
Пароль: 123456

---

## ✅ Реализованный функционал

### Задание 1 — Авторизация
- Форма входа с полями email и пароль
- Валидация: email в корректном формате, пароль не менее 6 символов
- Mock API для авторизации (имитация POST-запроса к серверу)
- JWT-токен сохраняется в localStorage
- Защита всех маршрутов через ProtectedRoute
- Редирект на /login при отсутствии токена
- Кнопка «Выйти» очищает токен и перенаправляет на /login

### Задание 2 — Service Worker
- Файл public/service-worker.js с тремя событиями:
  - install — кеширование основных ресурсов
  - fetch — стратегия Network First с фолбэком на кеш
  - activate — очистка устаревших версий кеша
- Офлайн-режим: приложение загружается из кеша без интернета
- Кеширование внешних API-запросов

### Задание 3 — Индикаторы
- Имя пользователя в шапке после входа
- Кнопка «Войти» если пользователь не авторизован
- Индикатор статуса сети (зелёный — онлайн, красный — офлайн)

---

## 🗂️ Структура проекта

src/
├── api/
│   └── authApi.js
├── components/
│   ├── Navbar.jsx
│   ├── NetworkStatus.jsx
│   ├── ProductCard.jsx
│   └── ProtectedRoute.jsx
├── context/
│   ├── CartContext.jsx
│   └── FavouritesContext.jsx
├── hooks/
│   └── useNetworkStatus.js
├── pages/
│   ├── Cart.jsx
│   ├── Favourites.jsx
│   ├── Home.jsx
│   ├── LoginPage.jsx
│   └── ProductDetail.jsx
├── utils/
│   └── auth.js
├── App.js
└── index.js
public/
└── service-worker.js

---

## 🔒 Безопасность

В проекте используется localStorage для хранения токена — это учебная демонстрация.

В production-приложениях важно учитывать:
- localStorage уязвим при XSS-атаках
- HttpOnly cookie защищает токен от чтения JavaScript-кодом
- SameSite cookie снижает риск CSRF-атак
- CORS настраивается на стороне сервера
- JWT должен проверяться сервером, а не только клиентом

---

## 🛠️ Технологии

- React 18
- React Router v6
- Service Worker API
- localStorage / JWT
- PWA (Progressive Web App)
