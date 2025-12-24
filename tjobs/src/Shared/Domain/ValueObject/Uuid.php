<?php

declare(strict_types=1);

namespace App\Shared\Domain\ValueObject;

use Symfony\Component\Uid\Uuid as SymfonyUuid;

/**
 * Базовый Value Object для UUID
 */
abstract class Uuid
{
    private function __construct(
        private readonly string $value
    ) {
        if (!SymfonyUuid::isValid($this->value)) {
            throw new \InvalidArgumentException("Invalid UUID: {$this->value}");
        }
    }

    public static function fromString(string $value): static
    {
        return new static($value);
    }

    public static function random(): static
    {
        return new static((string) SymfonyUuid::v4());
    }

    public function value(): string
    {
        return $this->value;
    }

    public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    public function __toString(): string
    {
        return $this->value;
    }
}

