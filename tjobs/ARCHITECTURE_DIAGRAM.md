# Архитектура TJOBS - Визуальная схема

## Структура модуля Vacancy (пример)

```
┌─────────────────────────────────────────────────────────────┐
│                    Infrastructure Layer                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  VacancyController (HTTP Entry Point)              │   │
│  │  - POST /api/vacancies                              │   │
│  │  - POST /api/vacancies/{id}/publish                 │   │
│  │  - GET  /api/vacancies/{id}                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│                          ▼                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Doctrine Repository (Persistence)                  │   │
│  │  - save(Vacancy)                                     │   │
│  │  - findById(VacancyId)                              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Command Handlers                                    │   │
│  │  - CreateVacancyHandler                             │   │
│  │  - PublishVacancyHandler                             │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Query Handlers                                      │   │
│  │  - GetVacancyQueryHandler                            │   │
│  │  - Returns: VacancyDTO (Read Model)                  │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│                          ▼                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Event Bus (Symfony Messenger)                      │   │
│  │  - Publishes Domain Events                          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                      Domain Layer                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Vacancy (Aggregate Root)                            │   │
│  │  - create()                                          │   │
│  │  - publish() → generates VacancyPublished event     │   │
│  │  - update()                                          │   │
│  │  - archive()                                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Value Objects                                       │   │
│  │  - Salary (min, max, negotiable, currency)          │   │
│  │  - Location (city, region, remote)                  │   │
│  │  - VacancyId, CompanyId (UUIDs)                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Domain Events                                       │   │
│  │  - VacancyPublished                                  │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Repository Interface                                │   │
│  │  - VacancyRepositoryInterface                       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Межмодульное взаимодействие

```
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Vacancy    │         │   Shared     │         │    Search    │
│   Module     │         │   Module     │         │   Module     │
│              │         │              │         │              │
│  ┌────────┐  │         │  ┌────────┐  │         │  ┌────────┐  │
│  │Vacancy │  │         │  │ Event  │  │         │  │Elastic │  │
│  │Aggregate│ │         │  │  Bus   │  │         │  │ search │  │
│  └────┬───┘  │         │  └───┬────┘  │         │  └───┬────┘  │
│       │      │         │      │       │         │      │       │
│       │ publish()      │      │       │         │      │       │
│       ├────────────────┼──────►│       │         │      │       │
│       │                │       │       │         │      │       │
│       │                │       │ dispatch       │      │       │
│       │                │       ├────────────────┼──────►│       │
│       │                │       │                │      │       │
│       │                │       │                │      │ index │
│       │                │       │                │      │       │
└───────┴────────────────┴───────┴────────────────┴──────┴───────┘
        │                │       │                │      │
        │                │       │                │      │
    Domain Event    Event Bus   Async Queue   Listener  Index
```

## Поток создания вакансии

```
1. HTTP Request
   POST /api/vacancies
   │
   ▼
2. VacancyController
   Creates CreateVacancyCommand
   │
   ▼
3. CreateVacancyHandler (Application)
   - Creates Domain Objects (Salary, Location)
   - Calls Vacancy::create() (Domain)
   - Saves via Repository (Infrastructure)
   - Publishes Domain Events
   │
   ▼
4. Vacancy Aggregate (Domain)
   - Validates business rules
   - Generates VacancyPublished event
   │
   ▼
5. Event Bus (Shared)
   Dispatches event asynchronously
   │
   ▼
6. VacancyPublishedListener (Search Module)
   - Receives event
   - Indexes to Elasticsearch
```

## CQRS разделение

```
┌─────────────────────────────────────────────────────────┐
│                    Command Side                          │
│  (Write Operations - Changes State)                     │
│                                                          │
│  Controller → Command → Handler → Aggregate → Repository│
│                                                          │
│  Uses: Doctrine ORM, Domain Models                      │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                     Query Side                          │
│  (Read Operations - No State Changes)                   │
│                                                          │
│  Controller → Query → Handler → Repository → DTO       │
│                                                          │
│  Uses: DTOs, Read Models, Elasticsearch (for search)   │
└─────────────────────────────────────────────────────────┘
```

