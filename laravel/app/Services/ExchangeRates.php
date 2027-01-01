<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use InvalidArgumentException;

/**
 * Loads exchange rates and keeps them in Laravel's cache.
 * Without CURRENCYFREAKS_API_KEY it uses daily rates from the Open Rates API.
 */
class ExchangeRates
{
    public const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'INR', 'PKR'];

    /** @return array{date: string, rates: array<string, float>} */
    public function latest(): array
    {
        $apiKey = config('services.currencyfreaks.key');

        return Cache::remember('exchange_rates', now()->addMinutes($apiKey ? 10 : 60), function () use ($apiKey) {
            $response = $apiKey
                ? Http::timeout(10)->withHeaders(['X-apikey' => $apiKey])->get(
                    'https://api.currencyfreaks.com/v2.0/rates/latest',
                    ['symbols' => implode(',', self::CURRENCIES)],
                )
                : Http::timeout(10)->get('https://open-rates.currencyfreaks.com/rates', ['base' => 'USD']);
            $data = $response->throw()->json();

            // With an API key, rates arrive as strings. Open Rates leaves out the base currency.
            $rates = ['USD' => 1.0] + array_map('floatval', $data['rates']);

            return [
                'date' => $data['date'],
                'rates' => array_intersect_key($rates, array_flip(self::CURRENCIES)),
            ];
        });
    }

    /** Every rate is quoted against USD, so divide two of them for any pair. */
    public function convert(float $amount, string $from, string $to): float
    {
        $rates = $this->latest()['rates'];
        if (! isset($rates[$from], $rates[$to])) {
            throw new InvalidArgumentException("No rate for $from or $to");
        }

        return $amount / $rates[$from] * $rates[$to];
    }
}
