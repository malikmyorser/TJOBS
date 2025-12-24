<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Query;

/**
 * Query для чтения вакансии (CQRS)
 * Используется для получения данных без изменения состояния
 */
final class GetVacancyQuery
{
    public function __construct(
        public readonly string $vacancyId
    ) {
    }
}

