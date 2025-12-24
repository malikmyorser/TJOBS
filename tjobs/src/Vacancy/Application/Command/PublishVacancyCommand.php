<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Command;

final class PublishVacancyCommand
{
    public function __construct(
        public readonly string $vacancyId
    ) {
    }
}

