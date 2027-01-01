require "net/http"

# Daily rates from the Open Rates API. No signup, no API key.
#
#   (100 * DailyRates.fetch["EUR"]).round(2)
class DailyRates
  def self.fetch(base = "USD")
    Rails.cache.fetch("open_rates/#{base}", expires_in: 1.hour) do
      response = Net::HTTP.get_response(URI("https://open-rates.currencyfreaks.com/rates?base=#{base}"))
      response.value # raises unless the request succeeded
      JSON.parse(response.body)["rates"]
    end
  end
end
