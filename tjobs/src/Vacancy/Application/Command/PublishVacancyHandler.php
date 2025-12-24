<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Command;

use App\Shared\Infrastructure\Messenger\DomainEventMessage;
use App\Vacancy\Domain\Model\VacancyId;
use App\Vacancy\Domain\Repository\VacancyRepositoryInterface;
use Symfony\Component\Messenger\MessageBusInterface;

final class PublishVacancyHandler
{
    public function __construct(
        private readonly VacancyRepositoryInterface $repository,
        private readonly MessageBusInterface $eventBus
    ) {
    }

    public function __invoke(PublishVacancyCommand $command): void
    {
        $vacancyId = new VacancyId($command->vacancyId);
        $vacancy = $this->repository->findById($vacancyId);

        if ($vacancy === null) {
            throw new \RuntimeException("Vacancy {$command->vacancyId} not found");
        }

        // Вызываем доменный метод
        $vacancy->publish();

        // Сохраняем изменения
        $this->repository->save($vacancy);

        // Публикуем события
        foreach ($vacancy->pullDomainEvents() as $event) {
            $this->eventBus->dispatch(new DomainEventMessage($event));
        }
    }
}

