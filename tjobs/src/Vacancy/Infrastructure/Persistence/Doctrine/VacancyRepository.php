<?php

declare(strict_types=1);

namespace App\Vacancy\Infrastructure\Persistence\Doctrine;

use App\Vacancy\Domain\Model\Vacancy;
use App\Vacancy\Domain\Model\VacancyId;
use App\Vacancy\Domain\Repository\VacancyRepositoryInterface;
use Doctrine\ORM\EntityManagerInterface;

/**
 * Doctrine Repository - Infrastructure Layer
 * Реализация репозитория через Doctrine ORM
 */
final class VacancyRepository implements VacancyRepositoryInterface
{
    public function __construct(
        private readonly EntityManagerInterface $em
    ) {
    }

    public function save(Vacancy $vacancy): void
    {
        $this->em->persist($vacancy);
        $this->em->flush();
    }

    public function findById(VacancyId $id): ?Vacancy
    {
        return $this->em->find(Vacancy::class, $id);
    }

    public function findByCompanyId(string $companyId): array
    {
        return $this->em->createQueryBuilder()
            ->select('v')
            ->from(Vacancy::class, 'v')
            ->where('v.companyId = :companyId')
            ->setParameter('companyId', $companyId)
            ->getQuery()
            ->getResult();
    }

    public function remove(Vacancy $vacancy): void
    {
        $this->em->remove($vacancy);
        $this->em->flush();
    }
}

