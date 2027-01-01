<?php

// Convert an amount with the CurrencyFreaks Open Rates API. No signup, no API key.

$json = file_get_contents('https://open-rates.currencyfreaks.com/rates?base=USD');
if ($json === false) {
    exit(1);
}
$data = json_decode($json, true, flags: JSON_THROW_ON_ERROR);

$amount = 100;
foreach (['EUR', 'GBP', 'JPY'] as $code) {
    echo $data['date'] . ": $amount USD = " . number_format($amount * $data['rates'][$code], 2, '.', '') . " $code\n";
}
