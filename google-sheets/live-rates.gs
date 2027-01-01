/**
 * Live exchange rate from the CurrencyFreaks API.
 * Save your key first: Project Settings > Script Properties > CURRENCYFREAKS_API_KEY.
 *
 * @param {string} from Currency to convert from, such as "USD".
 * @param {string} to Currency to convert to, such as "BTC".
 * @return {number} The rate.
 * @customfunction
 */
function LIVERATE(from, to) {
  const cache = CacheService.getScriptCache();
  const cacheKey = 'live_' + from + '_' + to;
  const cached = cache.get(cacheKey);
  if (cached) return Number(cached);

  const apiKey = PropertiesService.getScriptProperties().getProperty('CURRENCYFREAKS_API_KEY');
  if (!apiKey) throw new Error('Add CURRENCYFREAKS_API_KEY to the script properties');

  const response = UrlFetchApp.fetch(
    'https://api.currencyfreaks.com/v2.0/rates/latest?symbols=' + from + ',' + to,
    { headers: { 'X-apikey': apiKey }, muteHttpExceptions: true }
  );
  const data = JSON.parse(response.getContentText());
  if (response.getResponseCode() >= 400) throw new Error(data.message);
  if (!data.rates[from] || !data.rates[to]) throw new Error('No rate for ' + from + ' or ' + to);

  // Rates are quoted against USD and arrive as strings.
  const rate = Number(data.rates[to]) / Number(data.rates[from]);
  cache.put(cacheKey, String(rate), 3600); // 1 hour. Shorten it if your plan updates more often.
  return rate;
}
