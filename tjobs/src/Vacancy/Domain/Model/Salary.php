<?php

declare(strict_types=1);

namespace App\Vacancy\Domain\Model;

/**
 * Value Object для зарплаты
 * Инкапсулирует логику работы с зарплатой
 */
final class Salary
{
    private function __construct(
        private readonly ?int $min,
        private readonly ?int $max,
        private readonly bool $negotiable,
        private readonly string $currency = 'TJS'
    ) {
        if (!$this->negotiable && ($this->min === null || $this->min < 0)) {
            throw new \InvalidArgumentException('Salary min must be positive when not negotiable');
        }
        if ($this->min !== null && $this->max !== null && $this->min > $this->max) {
            throw new \InvalidArgumentException('Salary min cannot be greater than max');
        }
    }

    public static function fixed(int $amount, string $currency = 'TJS'): self
    {
        return new self($amount, $amount, false, $currency);
    }

    public static function range(int $min, int $max, string $currency = 'TJS'): self
    {
        return new self($min, $max, false, $currency);
    }

    public static function negotiable(string $currency = 'TJS'): self
    {
        return new self(null, null, true, $currency);
    }

    public function toArray(): array
    {
        return [
            'min' => $this->min,
            'max' => $this->max,
            'negotiable' => $this->negotiable,
            'currency' => $this->currency,
        ];
    }

    public function min(): ?int
    {
        return $this->min;
    }

    public function max(): ?int
    {
        return $this->max;
    }

    public function isNegotiable(): bool
    {
        return $this->negotiable;
    }

    public function currency(): string
    {
        return $this->currency;
    }
}

