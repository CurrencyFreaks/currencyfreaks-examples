/**
 * Daily exchange rate from the CurrencyFreaks Open Rates API. No signup, no API key.
 *
 * @param {string} from Currency to convert from, such as "USD".
 * @param {string} to Currency to convert to, such as "EUR".
 * @return {number} The rate.
 * @customfunction
 */
function DAILYRATE(from, to) {
  const cache = CacheService.getScriptCache();
  let body = cache.get('rates_' + from);
  if (!body) {
    body = UrlFetchApp.fetch('https://open-rates.currencyfreaks.com/rates?base=' + from).getContentText();
    cache.put('rates_' + from, body, 21600); // 6 hours, rates change once a day
  }
  const rate = JSON.parse(body).rates[to];
  if (rate === undefined) throw new Error('No rate for ' + to);
  return rate;
}
