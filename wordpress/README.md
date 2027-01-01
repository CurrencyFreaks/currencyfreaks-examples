# WordPress

A small plugin that adds a shortcode to show a price in another currency:

```
[local_price amount="49" from="USD" to="EUR"]
```

Copy `currencyfreaks-local-price.php` into `wp-content/plugins` and activate it. It uses daily rates from the Open Rates API, so it needs no API key. If the rates can't be loaded, it shows the original price.

For live rates, add your key to `wp-config.php`:

```php
define('CURRENCYFREAKS_API_KEY', 'your_api_key');
```

Guide: [WordPress currency converter](https://currencyfreaks.com/blog/WordPress-Currency-Converter)
