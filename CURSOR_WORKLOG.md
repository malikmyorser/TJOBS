# TJOBS — Журнал разработки

## 📋 О проекте
**TJOBS** — мобильное веб-приложение для поиска работы в Таджикистане.
- **Стек:** Symfony 7.4 (PHP 8.3), React 19, Tailwind CSS 4, PostgreSQL
- **Дизайн:** Dark Mode (#0b0c10, #0f1115), акцентный синий (#3b82f6)
- **Валюта:** TJS (Таджикские сомони)
- **Платформа:** Mobile-first PWA

---

## 🗓️ Сессия 1 — 24.12.2024

### ✅ Что сделано:

#### 1. Анализ UI-прототипов
- Изучены все файлы из `tjobs Okna/`
- Определена архитектура: 2 роли (Работник/Работодатель)
- Работник может иметь несколько профессиональных профилей

#### 2. Настройка окружения
- PHP 8.3.28 (Laragon)
- Composer 2.9.2
- Включён zip extension в php.ini

#### 3. Создание Symfony проекта
```bash
php composer.phar create-project symfony/skeleton tjobs
php composer.phar require webapp
php composer.phar require symfony/webpack-encore-bundle
```

#### 4. Настройка Frontend
- Webpack Encore с React и PostCSS
- Tailwind CSS 4 + @tailwindcss/postcss
- Lucide React для иконок

#### 5. Созданные React-компоненты:
| Файл | Описание |
|------|----------|
| `assets/react/App.jsx` | Главный роутер приложения |
| `assets/react/components/DevModePanel.jsx` | 🔧 Dev Mode — переключатель экранов |
| `assets/react/screens/AuthScreen.jsx` | Вход/Регистрация/Google OAuth |
| `assets/react/screens/OnboardingScreen.jsx` | 4 шага: Роль → Данные → Профессия → Город |
| `assets/react/screens/EmployerDashboard.jsx` | Кабинет работодателя: Вакансии/Чаты/Профиль |
| `assets/react/screens/WorkerDashboard.jsx` | Кабинет работника: Поиск/Отклики/Чат/Роли/Профиль |

#### 6. Dev Mode реализован
- Плавающая кнопка (оранжевая шестерёнка) в правом нижнем углу
- Появляется только в dev-окружении
- Позволяет мгновенно переключаться между экранами

#### 7. Symfony Controller
- `HomeController` с SPA-роутингом
- Все пути `/app/*` обрабатываются React

### 🚀 Запуск проекта:
```bash
cd E:\TJOBS\tjobs

# Компиляция assets
npm run dev

# Запуск сервера
php -S localhost:8000 -t public
```

Открыть: **http://localhost:8000**

### 🔄 Следующие шаги:
1. Создать сущности БД: User, Vacancy, Profile, Chat, Message
2. Настроить PostgreSQL
3. Реализовать API endpoints
4. Интегрировать Google OAuth
5. Добавить редактор вакансий (полная версия)

### ⚠️ Известные проблемы:
- Нет подключения к БД (PostgreSQL не настроен)
- Google OAuth пока mock

### 📁 Текущий файл/функция:
- Проект запущен и работает
- Frontend готов, ждём Backend

---

## 📚 Структура проекта

```
tjobs/
├── assets/
│   ├── react/
│   │   ├── App.jsx                    # Главный компонент
│   │   ├── components/
│   │   │   └── DevModePanel.jsx       # Dev Mode переключатель
│   │   ├── screens/
│   │   │   ├── AuthScreen.jsx         # Авторизация
│   │   │   ├── OnboardingScreen.jsx   # Онбординг
│   │   │   ├── EmployerDashboard.jsx  # Кабинет работодателя
│   │   │   └── WorkerDashboard.jsx    # Кабинет работника
│   │   └── hooks/                     # Хуки (пусто)
│   ├── styles/
│   │   └── app.css                    # Tailwind + кастомные стили
│   └── app.js                         # Entry point
├── public/
│   ├── build/                         # Скомпилированные assets
│   └── manifest.json                  # PWA manifest
├── src/
│   ├── Controller/
│   │   └── HomeController.php         # SPA роутер
│   ├── Entity/                        # (пусто, нужны сущности)
│   └── Repository/                    # (пусто)
├── templates/
│   ├── base.html.twig                 # Базовый шаблон
│   └── home/
│       └── index.html.twig            # Главная страница
├── tailwind.config.js
├── postcss.config.js
├── webpack.config.js
└── package.json
```

---

## 🎨 Дизайн-система

```css
/* Цвета */
--color-tj-bg: #0b0c10;
--color-tj-bg-secondary: #0f1115;
--color-tj-card: #1a1d23;
--color-tj-card-hover: #22252e;
--color-tj-input: #252a33;
--color-tj-accent: #3b82f6;
--color-tj-accent-hover: #2563eb;
```

---

## 🔧 Команды

```bash
# Компиляция (dev)
npm run dev

# Компиляция (watch)
npm run watch

# Компиляция (production)
npm run build

# Запуск сервера
php -S localhost:8000 -t public

# Или через Symfony CLI
symfony server:start
```
