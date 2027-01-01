# Ruby on Rails

Two service objects that cache the rates in `Rails.cache`. They use only Ruby's standard library and Rails, with no extra gem.

Copy `app/services` into your app, then:

```ruby
# Daily rates, no API key
(100 * DailyRates.fetch["EUR"]).round(2)

# Live rates, needs CURRENCYFREAKS_API_KEY
LiveRates.convert(100, from: "EUR", to: "GBP").round(2)
```

Guide: [Exchange rate API integration with Ruby on Rails](https://currencyfreaks.com/blog/Exchange-Rate-API-Integration-With-Ruby-On-Rails)
