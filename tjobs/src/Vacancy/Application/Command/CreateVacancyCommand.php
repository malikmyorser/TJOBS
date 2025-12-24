<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Command;

/**
 * Command для создания вакансии (CQRS)
 * Содержит только данные, необходимые для выполнения команды
 */
final class CreateVacancyCommand
{
    public function __construct(
        public readonly string $companyId,
        public readonly string $title,
        public readonly string $description,
        public readonly ?int $salaryMin,
        public readonly ?int $salaryMax,
        public readonly bool $salaryNegotiable,
        public readonly string $city,
        public readonly ?string $region,
        public readonly bool $remote
    ) {
    }
}

