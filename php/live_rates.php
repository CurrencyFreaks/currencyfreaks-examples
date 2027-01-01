<?php

// Convert amounts with the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable.

$apiKey = getenv('CURRENCYFREAKS_API_KEY');
if (!$apiKey) {
    fwrite(STDERR, "Set CURRENCYFREAKS_API_KEY first. Sign up at https://currencyfreaks.com/signup\n");
    exit(1);
}

$curl = curl_init('https://api.currencyfreaks.com/v2.0/rates/latest?symbols=EUR,GBP,JPY,BTC');
curl_setopt_array($curl, [
    CURLOPT_HTTPHEADER => ["X-apikey: $apiKey"],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
]);
$body = curl_exec($curl);
if ($body === false) {
    fwrite(STDERR, curl_error($curl) . "\n");
    exit(1);
}

$data = json_decode($body, true, flags: JSON_THROW_ON_ERROR);
$status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
if ($status >= 400) {
    fwrite(STDERR, "$status: {$data['message']}\n");
    exit(1);
}

// Rates arrive as strings. For invoices and payments, use BCMath instead of floats.
$rates = array_map('floatval', $data['rates']);

echo "Rates from {$data['date']}\n";
echo '100 USD = ' . number_format(100 * $rates['EUR'], 2, '.', '') . " EUR\n";
echo '100 USD = ' . number_format(100 * $rates['BTC'], 8, '.', '') . " BTC\n";

// Every rate is quoted against USD, so divide two of them for any other pair.
echo '100 EUR = ' . number_format(100 * $rates['GBP'] / $rates['EUR'], 2, '.', '') . " GBP\n";
