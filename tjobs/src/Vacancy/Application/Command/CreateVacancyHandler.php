<?php

declare(strict_types=1);

namespace App\Vacancy\Application\Command;

use App\Shared\Infrastructure\Messenger\DomainEventMessage;
use App\Vacancy\Domain\Model\CompanyId;
use App\Vacancy\Domain\Model\Location;
use App\Vacancy\Domain\Model\Salary;
use App\Vacancy\Domain\Model\Vacancy;
use App\Vacancy\Domain\Model\VacancyId;
use App\Vacancy\Domain\Repository\VacancyRepositoryInterface;
use Symfony\Component\Messenger\MessageBusInterface;

/**
 * Command Handler - Application Layer
 * Координирует работу доменного слоя и публикует события
 */
final class CreateVacancyHandler
{
    public function __construct(
        private readonly VacancyRepositoryInterface $repository,
        private readonly MessageBusInterface $eventBus
    ) {
    }

    public function __invoke(CreateVacancyCommand $command): string
    {
        // Создаем доменные объекты
        $vacancyId = VacancyId::random();
        $companyId = new CompanyId($command->companyId);
        
        $salary = $command->salaryNegotiable
            ? Salary::negotiable()
            : ($command->salaryMin === $command->salaryMax
                ? Salary::fixed($command->salaryMin)
                : Salary::range($command->salaryMin, $command->salaryMax));

        $location = $command->remote
            ? Location::remote()
            : Location::city($command->city, $command->region);

        // Создаем агрегат через фабричный метод
        $vacancy = Vacancy::create(
            id: $vacancyId,
            companyId: $companyId,
            title: $command->title,
            description: $command->description,
            salary: $salary,
            location: $location
        );

        // Сохраняем агрегат
        $this->repository->save($vacancy);

        // Публикуем доменные события
        foreach ($vacancy->pullDomainEvents() as $event) {
            $this->eventBus->dispatch(new DomainEventMessage($event));
        }

        return $vacancyId->value();
    }
}

