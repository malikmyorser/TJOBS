<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Model;

use App\Shared\Domain\Event\DomainEvent;
use App\Vacancy\Domain\Event\VacancyPublished;
use App\Vacancy\Domain\Exception\VacancyException;

/**
 * Агрегат Vacancy - корень агрегации для вакансий
 * Следует принципам DDD: инкапсулирует бизнес-логику
 */
final class Vacancy
{
    private ?\DateTimeImmutable $publishedAt = null;
    private array $domainEvents = [];

    private function __construct(
        private readonly VacancyId $id,
        private readonly CompanyId $companyId,
        private string $title,
        private string $description,
        private Salary $salary,
        private Location $location,
        private VacancyStatus $status,
        private readonly \DateTimeImmutable $createdAt,
        private \DateTimeImmutable $updatedAt
    ) {
    }

    public static function create(
        VacancyId $id,
        CompanyId $companyId,
        string $title,
        string $description,
        Salary $salary,
        Location $location
    ): self {
        $now = new \DateTimeImmutable();
        
        $vacancy = new self(
            id: $id,
            companyId: $companyId,
            title: $title,
            description: $description,
            salary: $salary,
            location: $location,
            status: VacancyStatus::DRAFT,
            createdAt: $now,
            updatedAt: $now
        );

        return $vacancy;
    }

    public function publish(): void
    {
        if ($this->status === VacancyStatus::PUBLISHED) {
            throw VacancyException::alreadyPublished($this->id);
        }

        $this->status = VacancyStatus::PUBLISHED;
        $this->publishedAt = new \DateTimeImmutable();
        $this->updatedAt = new \DateTimeImmutable();

        // Генерируем доменное событие
        $this->recordEvent(new VacancyPublished(
            vacancyId: $this->id->value(),
            companyId: $this->companyId->value(),
            title: $this->title,
            salary: $this->salary->toArray(),
            location: $this->location->toArray(),
            occurredOn: $this->publishedAt
        ));
    }

    public function update(string $title, string $description, Salary $salary, Location $location): void
    {
        if ($this->status === VacancyStatus::PUBLISHED) {
            // При публикации можно обновлять только через специальный процесс
            throw VacancyException::cannotUpdatePublished($this->id);
        }

        $this->title = $title;
        $this->description = $description;
        $this->salary = $salary;
        $this->location = $location;
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function archive(): void
    {
        $this->status = VacancyStatus::ARCHIVED;
        $this->updatedAt = new \DateTimeImmutable();
    }

    // Геттеры
    public function id(): VacancyId
    {
        return $this->id;
    }

    public function companyId(): CompanyId
    {
        return $this->companyId;
    }

    public function title(): string
    {
        return $this->title;
    }

    public function description(): string
    {
        return $this->description;
    }

    public function salary(): Salary
    {
        return $this->salary;
    }

    public function location(): Location
    {
        return $this->location;
    }

    public function status(): VacancyStatus
    {
        return $this->status;
    }

    public function publishedAt(): ?\DateTimeImmutable
    {
        return $this->publishedAt;
    }

    public function createdAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function updatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }

    // Работа с доменными событиями
    public function recordEvent(DomainEvent $event): void
    {
        $this->domainEvents[] = $event;
    }

    public function pullDomainEvents(): array
    {
        $events = $this->domainEvents;
        $this->domainEvents = [];
        return $events;
    }
}

