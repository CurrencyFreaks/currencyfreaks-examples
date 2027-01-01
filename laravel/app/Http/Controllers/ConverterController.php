<?php

namespace App\Http\Controllers;

use App\Services\ExchangeRates;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ConverterController extends Controller
{
    public function __invoke(Request $request, ExchangeRates $exchangeRates)
    {
        $input = $request->validate([
            'amount' => ['sometimes', 'numeric', 'min:0', 'max:1000000000000'],
            'from' => ['sometimes', Rule::in(ExchangeRates::CURRENCIES)],
            'to' => ['sometimes', Rule::in(ExchangeRates::CURRENCIES)],
        ]) + ['amount' => 100, 'from' => 'USD', 'to' => 'EUR'];

        return view('converter', $input + [
            'currencies' => ExchangeRates::CURRENCIES,
            'result' => $exchangeRates->convert((float) $input['amount'], $input['from'], $input['to']),
            'date' => $exchangeRates->latest()['date'],
        ]);
    }
}
