<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Exception;

use App\Vacancy\Domain\Model\VacancyId;

final class VacancyException extends \DomainException
{
    public static function alreadyPublished(VacancyId $id): self
    {
        return new self("Vacancy {$id->value()} is already published");
    }

    public static function cannotUpdatePublished(VacancyId $id): self
    {
        return new self("Cannot update published vacancy {$id->value()}");
    }

    public static function notFound(VacancyId $id): self
    {
        return new self("Vacancy {$id->value()} not found");
    }
}

