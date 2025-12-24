<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Query;

use App\Vacancy\Application\DTO\VacancyDTO;
use App\Vacancy\Domain\Model\VacancyId;
use App\Vacancy\Domain\Repository\VacancyRepositoryInterface;

/**
 * Query Handler - Application Layer
 * Читает данные через репозиторий и возвращает DTO
 */
final class GetVacancyQueryHandler
{
    public function __construct(
        private readonly VacancyRepositoryInterface $repository
    ) {
    }

    public function __invoke(GetVacancyQuery $query): ?VacancyDTO
    {
        $vacancyId = new VacancyId($query->vacancyId);
        $vacancy = $this->repository->findById($vacancyId);

        if ($vacancy === null) {
            return null;
        }

        return new VacancyDTO(
            id: $vacancy->id()->value(),
            companyId: $vacancy->companyId()->value(),
            title: $vacancy->title(),
            description: $vacancy->description(),
            salary: $vacancy->salary()->toArray(),
            location: $vacancy->location()->toArray(),
            status: $vacancy->status()->value,
            publishedAt: $vacancy->publishedAt()?->format(\DateTimeInterface::ATOM),
            createdAt: $vacancy->createdAt()->format(\DateTimeInterface::ATOM),
            updatedAt: $vacancy->updatedAt()->format(\DateTimeInterface::ATOM)
        );
    }
}

