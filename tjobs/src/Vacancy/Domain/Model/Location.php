<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Model;

/**
 * Value Object для локации
 */
final class Location
{
    private function __construct(
        private readonly string $city,
        private readonly ?string $region = null,
        private readonly bool $remote = false
    ) {
        if (empty($this->city) && !$this->remote) {
            throw new \InvalidArgumentException('City is required for non-remote locations');
        }
    }

    public static function city(string $city, ?string $region = null): self
    {
        return new self($city, $region, false);
    }

    public static function remote(): self
    {
        return new self('Удаленно', null, true);
    }

    public function toArray(): array
    {
        return [
            'city' => $this->city,
            'region' => $this->region,
            'remote' => $this->remote,
        ];
    }

    public function city(): string
    {
        return $this->city;
    }

    public function region(): ?string
    {
        return $this->region;
    }

    public function isRemote(): bool
    {
        return $this->remote;
    }
}

