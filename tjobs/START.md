# TJOBS - Инструкция по запуску

## Быстрый старт

### 1. Установка зависимостей

#### PHP зависимости (Composer)
```bash
cd E:\TJOBS\tjobs
php composer.phar install
```

#### Node.js зависимости (npm)
```bash
cd E:\TJOBS\tjobs
npm install
```

### 2. Настройка окружения

#### Создать .env файл (если его нет)
```bash
cp .env .env.local
```

#### Настроить базу данных в .env.local
```env
DATABASE_URL="postgresql://user:password@127.0.0.1:5432/tjobs?serverVersion=15&charset=utf8"
```

### 3. Запуск приложения

#### Вариант 1: Автоматический запуск (Windows)

**Просто запустите:**
```bash
start.bat
```

Этот скрипт автоматически запустит оба процесса.

#### Вариант 2: Два терминала (рекомендуется)

**Терминал 1 - Symfony сервер:**
```bash
cd E:\TJOBS\tjobs
C:\laragon\bin\php\php-8.3.28-Win32-vs16-x64\php.exe -S localhost:8000 -t public
```

**Терминал 2 - Webpack Encore (сборка фронтенда):**
```bash
cd E:\TJOBS\tjobs
npm run watch
```

#### Вариант 3: Один терминал (фоновые процессы)

**Windows PowerShell:**
```powershell
cd E:\TJOBS\tjobs

# Запустить Symfony сервер в фоне
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd E:\TJOBS\tjobs; C:\laragon\bin\php\php-8.3.28-Win32-vs16-x64\php.exe -S localhost:8000 -t public"

# Запустить Webpack в текущем терминале
npm run watch
```

### 4. Открыть в браузере

```
http://localhost:8000
```

## Команды для разработки

### Frontend (React + Tailwind)
```bash
# Разовая сборка
npm run dev

# Сборка с отслеживанием изменений (рекомендуется)
npm run watch

# Production сборка
npm run build
```

### Backend (Symfony)
```bash
# Очистить кеш
php bin/console cache:clear

# Создать миграцию БД
php bin/console make:migration

# Применить миграции
php bin/console doctrine:migrations:migrate

# Запустить Messenger worker (для асинхронных событий)
php bin/console messenger:consume async -vv
```

## Проверка работоспособности

### 1. Проверить, что Symfony работает
Откройте: `http://localhost:8000`

Должна загрузиться React-приложение или приветственная страница Symfony.

### 2. Проверить API
```bash
# Создать вакансию (пример)
curl -X POST http://localhost:8000/api/vacancies \
  -H "Content-Type: application/json" \
  -d '{
    "company_id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Test Vacancy",
    "description": "Test description",
    "salary": {"min": 10000, "max": 15000, "negotiable": false},
    "location": {"city": "Душанбе", "region": null, "remote": false}
  }'
```

## Решение проблем

### Порт 8000 занят
Измените порт в команде запуска:
```bash
php -S localhost:8001 -t public
```

### Webpack не компилируется
```bash
# Очистить кеш и переустановить
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Ошибки с путями PHP
Убедитесь, что используете полный путь к PHP:
```bash
C:\laragon\bin\php\php-8.3.28-Win32-vs16-x64\php.exe
```

## Структура портов

- **8000** - Symfony HTTP сервер
- **8080** - Webpack Dev Server (если используется `npm run dev-server`)

## Dev Mode

В приложении есть Dev Mode панель (оранжевая кнопка справа внизу) для быстрого переключения между экранами:
- Авторизация
- Онбординг
- Работник
- Работодатель

