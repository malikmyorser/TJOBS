<?php

declare(strict_types=1);

namespace App\Shared\Domain\Event;

/**
 * Базовый интерфейс для всех доменных событий
 * Все события должны быть immutable и содержать только примитивные типы
 */
interface DomainEvent
{
    public function occurredOn(): \DateTimeImmutable;
    
    public function eventId(): string;
}

