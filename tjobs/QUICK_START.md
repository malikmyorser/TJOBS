# TJOBS - Quick Start Guide

## Архитектура модуля Vacancy (пример использования)

### Создание вакансии через API

```bash
POST /api/vacancies
Content-Type: application/json

{
  "company_id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Senior Frontend Developer",
  "description": "Ищем опытного разработчика...",
  "salary": {
    "min": 15000,
    "max": 20000,
    "negotiable": false
  },
  "location": {
    "city": "Душанбе",
    "region": "Душанбе",
    "remote": false
  }
}
```

**Что происходит:**
1. `VacancyController` получает запрос
2. Создается `CreateVacancyCommand`
3. `CreateVacancyHandler` обрабатывает команду:
   - Создает доменные объекты (Salary, Location)
   - Вызывает `Vacancy::create()` (Domain)
   - Сохраняет через Repository
   - Публикует `VacancyPublished` событие
4. `Search` модуль получает событие и индексирует в Elasticsearch

### Публикация вакансии

```bash
POST /api/vacancies/{id}/publish
```

**Что происходит:**
1. `PublishVacancyHandler` загружает вакансию
2. Вызывается `$vacancy->publish()` (Domain метод)
3. Генерируется `VacancyPublished` событие
4. Событие публикуется через Event Bus
5. Search модуль индексирует вакансию

### Получение вакансии

```bash
GET /api/vacancies/{id}
```

**Что происходит:**
1. `GetVacancyQueryHandler` загружает вакансию
2. Возвращает `VacancyDTO` (Read Model)
3. Нет изменения состояния (Query side CQRS)

## Настройка Symfony Messenger

### 1. Установить транспорт (Redis)

```bash
composer require symfony/redis-messenger
```

### 2. Настроить .env

```env
MESSENGER_TRANSPORT_DSN=redis://localhost:6379/messages
```

### 3. Запустить worker

```bash
php bin/console messenger:consume async -vv
```

## Структура модуля (шаблон)

При создании нового модуля следуйте структуре:

```
src/YourModule/
├── Domain/
│   ├── Model/          # Агрегаты, Value Objects
│   ├── Event/          # Domain Events
│   ├── Exception/      # Domain Exceptions
│   └── Repository/    # Repository Interfaces
├── Application/
│   ├── Command/        # Command + Handler
│   ├── Query/          # Query + Handler
│   └── DTO/            # Data Transfer Objects
└── Infrastructure/
    ├── Controller/     # HTTP Controllers
    ├── Persistence/     # Repository Implementations
    └── EventListener/   # Listeners для событий других модулей
```

## Принципы разработки

1. **Domain Layer** - только бизнес-логика, без зависимостей
2. **Application Layer** - координирует Domain, использует Repository
3. **Infrastructure Layer** - реализует интерфейсы, HTTP, БД
4. **События** - для межмодульного взаимодействия
5. **CQRS** - Commands изменяют, Queries читают

## Тестирование

### Unit тесты (Domain)

```php
public function test_can_publish_vacancy(): void
{
    $vacancy = Vacancy::create(...);
    $vacancy->publish();
    
    $this->assertEquals(VacancyStatus::PUBLISHED, $vacancy->status());
    $this->assertNotNull($vacancy->publishedAt());
}
```

### Integration тесты (Application)

```php
public function test_create_vacancy_command(): void
{
    $command = new CreateVacancyCommand(...);
    $handler = new CreateVacancyHandler($repository, $eventBus);
    
    $id = $handler($command);
    
    $this->assertNotNull($id);
    $this->assertEventDispatched(VacancyPublished::class);
}
```

## Миграция в микросервисы

Архитектура готова к миграции:

1. **Модули изолированы** - нет прямых зависимостей
2. **События через Message Bus** - легко заменить на RabbitMQ/Kafka
3. **Repository Interfaces** - легко заменить на HTTP клиенты
4. **Shared модуль** - можно вынести в отдельный пакет

## Полезные команды

```bash
# Создать миграцию
php bin/console make:migration

# Применить миграции
php bin/console doctrine:migrations:migrate

# Запустить Messenger worker
php bin/console messenger:consume async

# Очистить кеш
php bin/console cache:clear
```

