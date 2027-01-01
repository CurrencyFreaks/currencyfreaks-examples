<?php
/**
 * Plugin Name: CurrencyFreaks Local Price
 * Description: Adds the [local_price amount="49" from="USD" to="EUR"] shortcode.
 * Version: 1.0.0
 * Requires PHP: 7.4
 * License: MIT
 *
 * Without a key it uses daily rates from the Open Rates API. For live rates,
 * add this line to wp-config.php: define('CURRENCYFREAKS_API_KEY', 'your_api_key');
 */

if (!defined('ABSPATH')) {
    exit;
}

/** Returns the rate between two currencies, or null if there is none. */
function cf_local_price_rate($from, $to)
{
    $key   = defined('CURRENCYFREAKS_API_KEY') ? CURRENCYFREAKS_API_KEY : '';
    $cache = 'cf_rate_' . ($key ? 'live_' : 'daily_') . $from . '_' . $to;
    $rate  = get_transient($cache);
    if ($rate) {
        return (float) $rate;
    }

    $response = $key
        ? wp_remote_get(
            "https://api.currencyfreaks.com/v2.0/rates/latest?symbols=$from,$to",
            ['headers' => ['X-apikey' => $key], 'timeout' => 10]
        )
        : wp_remote_get("https://open-rates.currencyfreaks.com/rates?base=$from", ['timeout' => 10]);
    $rates = json_decode(wp_remote_retrieve_body($response), true)['rates'] ?? [];

    // Live rates are quoted against USD. Open Rates are already quoted against $from.
    $base = $key ? (float) ($rates[$from] ?? 0) : 1.0;
    if (!$base || empty($rates[$to])) {
        return null;
    }
    $rate = (float) $rates[$to] / $base;
    set_transient($cache, $rate, $key ? HOUR_IN_SECONDS : 6 * HOUR_IN_SECONDS);

    return $rate;
}

add_shortcode('local_price', function ($atts) {
    $atts   = shortcode_atts(['amount' => '1', 'from' => 'USD', 'to' => 'EUR'], $atts);
    $amount = (float) $atts['amount'];
    $from   = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $atts['from']));
    $to     = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $atts['to']));

    $rate = $from === $to ? 1.0 : cf_local_price_rate($from, $to);
    if ($rate === null) {
        return esc_html(number_format_i18n($amount, 2) . ' ' . $from); // keep the original price
    }
    return esc_html(number_format_i18n($amount * $rate, 2) . ' ' . $to);
});
