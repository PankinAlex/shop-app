# 🛒 Shop App — Интернет-магазин с авторизацией и PWA

## 📌 Описание
React-приложение интернет-магазина с системой авторизации, 
защитой маршрутов и поддержкой PWA (Progressive Web App).

## 🔐 Авторизация
- Форма входа с полями email и пароль
- Валидация: email — корректный формат, пароль — минимум 6 символов
- JWT-токен сохраняется в localStorage
- Защищённые маршруты (ProtectedRoute)
- Кнопка «Выйти» — очищает токен и перенаправляет на /login

**Тестовые данные:**
- Email: `user@test.com`
- Пароль: `123456`

## 📡 Индикаторы статуса
- Имя пользователя отображается в Navbar после входа
- Компонент NetworkStatus показывает состояние сети (онлайн/офлайн)

## ⚙️ Service Worker / PWA
- Кеширование статических ресурсов (index.html, JS, CSS, manifest.json)
- Стратегия: Network First
- Офлайн-режим: приложение загружается из кеша

## 🗂️ Структура проекта
- `src/api/authApi.js` — логика авторизации
- `src/utils/auth.js` — работа с localStorage
- `src/components/Navbar.jsx` — навбар с именем пользователя
- `src/components/NetworkStatus.jsx` — индикатор сети
- `src/components/ProtectedRoute.jsx` — защита маршрутов
- `src/pages/LoginPage.jsx` — страница входа
- `public/service-worker.js` — Service Worker

## 🛠️ Запуск
npm install
npm run build
npx serve -s build
