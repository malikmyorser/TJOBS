<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Event;

use App\Shared\Domain\Event\DomainEvent;

/**
 * Доменное событие: Вакансия опубликована
 * Это событие будет обработано модулем Search для индексации
 */
final class VacancyPublished implements DomainEvent
{
    public function __construct(
        private readonly string $vacancyId,
        private readonly string $companyId,
        private readonly string $title,
        private readonly array $salary,
        private readonly array $location,
        private readonly \DateTimeImmutable $occurredOn
    ) {
    }

    public function vacancyId(): string
    {
        return $this->vacancyId;
    }

    public function companyId(): string
    {
        return $this->companyId;
    }

    public function title(): string
    {
        return $this->title;
    }

    public function salary(): array
    {
        return $this->salary;
    }

    public function location(): array
    {
        return $this->location;
    }

    public function occurredOn(): \DateTimeImmutable
    {
        return $this->occurredOn;
    }

    public function eventId(): string
    {
        return $this->vacancyId . '_published_' . $this->occurredOn->getTimestamp();
    }
}

