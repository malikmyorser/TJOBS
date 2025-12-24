<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\Messenger;

use App\Shared\Domain\Event\DomainEvent;
use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\MessageBusInterface;

/**
 * Обертка для публикации доменных событий через Symfony Messenger
 */
final class DomainEventMessage
{
    public function __construct(
        private readonly DomainEvent $event
    ) {
    }
    
    public function getEvent(): DomainEvent
    {
        return $this->event;
    }
}

