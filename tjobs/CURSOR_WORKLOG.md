# TJOBS - Журнал разработки

## Сессия: 24 декабря 2024

### Что было сделано:

#### 1. Базовая структура проекта
- ✅ Развернут Symfony 7 проект
- ✅ Настроен Webpack Encore с React и Tailwind CSS
- ✅ Созданы базовые экраны: Auth, Onboarding, WorkerDashboard, EmployerDashboard
- ✅ Реализован Dev Mode для быстрого переключения экранов

#### 2. Адаптивный дизайн (КЛЮЧЕВОЕ ОБНОВЛЕНИЕ)
- ✅ **Создана новая архитектура Layout**
- ✅ **Desktop (≥768px):** Sidebar слева + широкий контент
- ✅ **Mobile (<768px):** Bottom Tab Bar + мобильный интерфейс
- ✅ Компонент `Layout.jsx` - главный макет
- ✅ Компонент `Sidebar.jsx` - боковая навигация для десктопа
- ✅ Компонент `MobileTabBar.jsx` - нижняя навигация для мобильных

#### 3. Обновленные экраны:
- ✅ `WorkerDashboard.jsx` - полностью переписан с адаптивным дизайном
- ✅ `EmployerDashboard.jsx` - полностью переписан с адаптивным дизайном
- ✅ `AuthScreen.jsx` - адаптивные отступы
- ✅ `OnboardingScreen.jsx` - адаптивные отступы

### Структура компонентов:
```
assets/react/
├── App.jsx                 # Главный компонент с роутингом
├── components/
│   ├── Layout.jsx          # Адаптивный макет (Sidebar + TabBar)
│   ├── Sidebar.jsx         # Десктоп навигация
│   └── MobileTabBar.jsx    # Мобильная навигация
└── screens/
    ├── AuthScreen.jsx      # Авторизация
    ├── OnboardingScreen.jsx # Онбординг
    ├── WorkerDashboard.jsx  # Кабинет работника
    └── EmployerDashboard.jsx # Кабинет работодателя
```

### Дизайн-система:
- **Цвета:** Темный премиум (#0b0c10, #0f1115, #1a1d23)
- **Акцент:** Синий (#3b82f6)
- **Валюта:** TJS (Таджикские сомони)
- **Breakpoint:** 768px (md)

### Технологии:
- Symfony 7 (PHP 8.3)
- React 18
- Tailwind CSS 4
- Webpack Encore
- PostgreSQL (настроить)

---

#### 4. Backend архитектура - Модульный Монолит (КРИТИЧЕСКОЕ ОБНОВЛЕНИЕ)
- ✅ **Создана архитектура Modular Monolith** по образцу hh.ru
- ✅ **Hexagonal Architecture + DDD** - разделение на слои
- ✅ **Модульная структура:**
  - `src/Shared` - общие компоненты (Events, Value Objects)
  - `src/Vacancy` - модуль вакансий (полная реализация)
  - `src/Search` - модуль поиска (EventListener для Elasticsearch)
  - `src/Auth`, `src/Candidate`, `src/Interaction` - структура создана
- ✅ **CQRS** - разделение Commands (запись) и Queries (чтение)
- ✅ **Event Bus** - Symfony Messenger для межмодульного взаимодействия
- ✅ **Модуль Vacancy полностью реализован:**
  - Domain Layer: Vacancy агрегат, Value Objects (Salary, Location)
  - Application Layer: Command/Query Handlers, DTOs
  - Infrastructure Layer: Controller, Doctrine Repository
  - Domain Events: VacancyPublished для индексации

### Backend структура:
```
src/
├── Shared/              # Общие компоненты
│   ├── Domain/Event/    # DomainEvent интерфейс
│   └── Infrastructure/Messenger/ # Event Bus
│
├── Vacancy/            # Модуль вакансий (полная реализация)
│   ├── Domain/         # Бизнес-логика
│   │   ├── Model/      # Vacancy, Salary, Location, etc.
│   │   ├── Event/      # VacancyPublished
│   │   └── Repository/ # VacancyRepositoryInterface
│   ├── Application/    # Use Cases
│   │   ├── Command/    # CreateVacancyHandler, PublishVacancyHandler
│   │   ├── Query/      # GetVacancyQueryHandler
│   │   └── DTO/        # VacancyDTO (Read Model)
│   └── Infrastructure/ # Реализации
│       ├── Controller/ # VacancyController (HTTP)
│       └── Persistence/Doctrine/ # VacancyRepository
│
└── Search/             # Модуль поиска
    └── Infrastructure/EventListener/ # VacancyPublishedListener
```

### Архитектурные принципы:
- **Hexagonal Architecture** - изоляция домена от инфраструктуры
- **DDD** - агрегаты, Value Objects, Domain Events
- **CQRS** - разделение чтения и записи
- **Event-Driven** - модули взаимодействуют через события
- **Modular Monolith** - готовность к миграции в микросервисы

---

## Следующие шаги:
1. [ ] Настроить Doctrine маппинги для агрегатов
2. [ ] Интегрировать Elasticsearch для поиска
3. [ ] Реализовать модули Auth, Candidate, Interaction
4. [ ] Настроить асинхронную обработку событий (RabbitMQ/Redis)
5. [ ] Добавить тесты (Unit, Integration, E2E)
6. [ ] Создать миграции БД

## Ошибки/Проблемы:
- Нужно добавить Doctrine маппинги для Vacancy агрегата
- Настроить Symfony Messenger transport (Redis/RabbitMQ)

## Последний остановленный файл:
`tjobs/src/Vacancy/Infrastructure/Controller/VacancyController.php`

## Документация:
- `README_ARCHITECTURE.md` - описание архитектуры
- `ARCHITECTURE_DIAGRAM.md` - визуальные схемы

---
*Обновлено: 24.12.2024 - Добавлена backend архитектура*

