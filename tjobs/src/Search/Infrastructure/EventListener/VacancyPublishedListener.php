<?php

declare(strict_types=1);

namespace App\Search\Infrastructure\EventListener;

use App\Shared\Infrastructure\Messenger\DomainEventMessage;
use App\Vacancy\Domain\Event\VacancyPublished;
use Psr\Log\LoggerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

/**
 * Event Listener - Infrastructure Layer модуля Search
 * Слушает события из модуля Vacancy и индексирует их в Elasticsearch
 * Демонстрирует межмодульное взаимодействие через события
 */
#[AsMessageHandler]
final class VacancyPublishedListener
{
    public function __construct(
        private readonly LoggerInterface $logger
        // В реальности здесь будет Elasticsearch клиент
    ) {
    }

    public function __invoke(DomainEventMessage $message): void
    {
        $event = $message->getEvent();

        if (!$event instanceof VacancyPublished) {
            return;
        }

        // Асинхронная индексация в Elasticsearch
        $this->indexVacancy($event);
    }

    private function indexVacancy(VacancyPublished $event): void
    {
        $document = [
            'id' => $event->vacancyId(),
            'company_id' => $event->companyId(),
            'title' => $event->title(),
            'salary' => $event->salary(),
            'location' => $event->location(),
            'published_at' => $event->occurredOn()->format(\DateTimeInterface::ATOM),
        ];

        // TODO: Реальная интеграция с Elasticsearch
        $this->logger->info('Indexing vacancy to Elasticsearch', [
            'vacancy_id' => $event->vacancyId(),
            'document' => $document,
        ]);
    }
}

