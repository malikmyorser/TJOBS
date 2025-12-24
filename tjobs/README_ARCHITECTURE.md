# TJOBS - Архитектура Модульного Монолита

## Обзор

Проект построен по принципам **Modular Monolith** с использованием **Hexagonal Architecture** и **Domain-Driven Design (DDD)**.

## Структура модулей

```
src/
├── Shared/              # Общие компоненты
│   ├── Domain/          # Общие доменные концепции
│   └── Infrastructure/ # Общая инфраструктура (Messenger, etc.)
│
├── Auth/               # Модуль аутентификации
│   └── ...
│
├── Vacancy/            # Модуль вакансий
│   ├── Domain/         # Доменный слой (бизнес-логика)
│   ├── Application/    # Слой приложения (Use Cases)
│   └── Infrastructure/ # Инфраструктурный слой (DB, HTTP, etc.)
│
├── Candidate/          # Модуль кандидатов
├── Interaction/        # Модуль взаимодействий (отклики, чаты)
└── Search/             # Модуль поиска (Elasticsearch)
```

## Архитектурные слои

### 1. Domain Layer (Доменный слой)
- **Агрегаты** - корни агрегации (например, `Vacancy`)
- **Value Objects** - неизменяемые объекты (`Salary`, `Location`)
- **Domain Events** - события домена (`VacancyPublished`)
- **Repository Interfaces** - контракты для работы с данными

### 2. Application Layer (Слой приложения)
- **Commands** - команды для изменения состояния (CQRS)
- **Queries** - запросы для чтения данных (CQRS)
- **DTOs** - объекты передачи данных (Read Models)
- **Handlers** - обработчики команд и запросов

### 3. Infrastructure Layer (Инфраструктурный слой)
- **Controllers** - точки входа HTTP
- **Doctrine Repositories** - реализации репозиториев
- **Event Listeners** - слушатели событий из других модулей
- **External Services** - интеграции с внешними сервисами

## Межмодульное взаимодействие

Модули **не зависят друг от друга напрямую**. Взаимодействие происходит через:

1. **Domain Events** - доменные события через Symfony Messenger
2. **Shared DTOs** - общие DTO в модуле `Shared`
3. **Event Bus** - асинхронная обработка событий

### Пример: Vacancy → Search

1. `Vacancy` модуль публикует `VacancyPublished` событие
2. Symfony Messenger доставляет событие асинхронно
3. `Search` модуль слушает событие и индексирует в Elasticsearch

## CQRS (Command Query Responsibility Segregation)

- **Commands** - изменяют состояние, работают с агрегатами
- **Queries** - читают данные, возвращают DTOs
- Разделение чтения и записи для масштабируемости

## Пример использования модуля Vacancy

### Создание вакансии

```php
// 1. Controller получает HTTP запрос
POST /api/vacancies

// 2. Controller создает Command
$command = new CreateVacancyCommand(...);

// 3. Command Handler обрабатывает команду
$handler = new CreateVacancyHandler($repository, $eventBus);
$vacancyId = $handler($command);

// 4. Handler создает доменный агрегат
$vacancy = Vacancy::create(...);

// 5. Handler сохраняет через Repository
$repository->save($vacancy);

// 6. Handler публикует доменные события
$eventBus->dispatch(new DomainEventMessage($event));
```

### Публикация вакансии

```php
// 1. Вызывается доменный метод
$vacancy->publish();

// 2. Генерируется доменное событие
$event = new VacancyPublished(...);

// 3. Событие публикуется через Event Bus
$eventBus->dispatch($event);

// 4. Search модуль получает событие асинхронно
// 5. Elasticsearch индексирует вакансию
```

## Миграция в микросервисы

Архитектура спроектирована для легкой миграции:

1. **Модули уже изолированы** - нет прямых зависимостей
2. **События через Message Bus** - легко заменить на RabbitMQ/Kafka
3. **Repository Interfaces** - легко заменить на HTTP клиенты
4. **Shared модуль** - можно вынести в отдельный пакет

## Технологии

- **Symfony 7** - фреймворк
- **PHP 8.3+** - язык программирования
- **Doctrine ORM** - для записи (Command side)
- **Elasticsearch** - для поиска (Query side)
- **Symfony Messenger** - Event Bus
- **PostgreSQL** - основная БД

## Следующие шаги

1. Настроить Doctrine маппинги для агрегатов
2. Интегрировать Elasticsearch
3. Реализовать модули Auth, Candidate, Interaction
4. Настроить асинхронную обработку событий
5. Добавить тесты (Unit, Integration, E2E)

