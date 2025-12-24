<?php

declare(strict_types=1);

namespace App\Vacancy\Infrastructure\Controller;

use App\Vacancy\Application\Command\CreateVacancyCommand;
use App\Vacancy\Application\Command\CreateVacancyHandler;
use App\Vacancy\Application\Command\PublishVacancyCommand;
use App\Vacancy\Application\Command\PublishVacancyHandler;
use App\Vacancy\Application\Query\GetVacancyQuery;
use App\Vacancy\Application\Query\GetVacancyQueryHandler;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Controller - Infrastructure Layer (Entry Point)
 * Тонкий слой, делегирует работу в Application Layer
 */
#[Route('/api/vacancies', name: 'vacancy_')]
final class VacancyController extends AbstractController
{
    public function __construct(
        private readonly CreateVacancyHandler $createHandler,
        private readonly PublishVacancyHandler $publishHandler,
        private readonly GetVacancyQueryHandler $queryHandler
    ) {
    }

    #[Route('', name: 'create', methods: ['POST'])]
    public function create(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $command = new CreateVacancyCommand(
            companyId: $data['company_id'],
            title: $data['title'],
            description: $data['description'],
            salaryMin: $data['salary']['min'] ?? null,
            salaryMax: $data['salary']['max'] ?? null,
            salaryNegotiable: $data['salary']['negotiable'] ?? false,
            city: $data['location']['city'] ?? '',
            region: $data['location']['region'] ?? null,
            remote: $data['location']['remote'] ?? false
        );

        $vacancyId = ($this->createHandler)($command);

        return new JsonResponse(['id' => $vacancyId], Response::HTTP_CREATED);
    }

    #[Route('/{id}/publish', name: 'publish', methods: ['POST'])]
    public function publish(string $id): JsonResponse
    {
        $command = new PublishVacancyCommand(vacancyId: $id);
        ($this->publishHandler)($command);

        return new JsonResponse(['status' => 'published'], Response::HTTP_OK);
    }

    #[Route('/{id}', name: 'get', methods: ['GET'])]
    public function get(string $id): JsonResponse
    {
        $query = new GetVacancyQuery(vacancyId: $id);
        $dto = ($this->queryHandler)($query);

        if ($dto === null) {
            return new JsonResponse(['error' => 'Not found'], Response::HTTP_NOT_FOUND);
        }

        return new JsonResponse([
            'id' => $dto->id,
            'company_id' => $dto->companyId,
            'title' => $dto->title,
            'description' => $dto->description,
            'salary' => $dto->salary,
            'location' => $dto->location,
            'status' => $dto->status,
            'published_at' => $dto->publishedAt,
            'created_at' => $dto->createdAt,
            'updated_at' => $dto->updatedAt,
        ]);
    }
}

