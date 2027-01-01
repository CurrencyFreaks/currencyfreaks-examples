# Laravel

A converter page with a service class that caches the rates.

1. Copy `app` and `resources` into your Laravel app.
2. Add this entry to `config/services.php`:

   ```php
   'currencyfreaks' => ['key' => env('CURRENCYFREAKS_API_KEY')],
   ```

3. Add the route to `routes/web.php`:

   ```php
   use App\Http\Controllers\ConverterController;

   Route::get('/converter', ConverterController::class);
   ```

4. Run `php artisan serve` and open http://localhost:8000/converter.

Without an API key, the page uses daily rates from the Open Rates API. Add `CURRENCYFREAKS_API_KEY` to your `.env` file to get live rates, then run `php artisan cache:clear`.

Guide: [PHP and Laravel currency API](https://currencyfreaks.com/blog/Laravel-Currency-API-Integration)
