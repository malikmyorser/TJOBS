<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Repository;

use App\Vacancy\Domain\Model\Vacancy;
use App\Vacancy\Domain\Model\VacancyId;

/**
 * Repository Interface - Domain Layer
 * Определяет контракт для работы с агрегатами
 * Реализация находится в Infrastructure слое
 */
interface VacancyRepositoryInterface
{
    public function save(Vacancy $vacancy): void;

    public function findById(VacancyId $id): ?Vacancy;

    public function findByCompanyId(string $companyId): array;

    public function remove(Vacancy $vacancy): void;
}

