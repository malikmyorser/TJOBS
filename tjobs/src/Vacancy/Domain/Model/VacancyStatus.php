<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Model;

enum VacancyStatus: string
{
    case DRAFT = 'draft';
    case PUBLISHED = 'published';
    case ARCHIVED = 'archived';
    case CLOSED = 'closed';
}

