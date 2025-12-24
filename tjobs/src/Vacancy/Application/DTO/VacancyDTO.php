<?php

declare(strict_types=1);

namespace App\Vacancy\Application\DTO;

/**
 * DTO для чтения вакансии (Read Model)
 * Оптимизирован для представления, не содержит бизнес-логики
 */
final class VacancyDTO
{
    public function __construct(
        public readonly string $id,
        public readonly string $companyId,
        public readonly string $title,
        public readonly string $description,
        public readonly array $salary,
        public readonly array $location,
        public readonly string $status,
        public readonly ?string $publishedAt,
        public readonly string $createdAt,
        public readonly string $updatedAt
    ) {
    }
}

