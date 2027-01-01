require "bigdecimal"
require "net/http"

# Live rates from the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable.
#
#   LiveRates.convert(100, from: "EUR", to: "GBP").round(2)
class LiveRates
  class Error < StandardError; end

  SYMBOLS = %w[USD EUR GBP JPY CAD AUD CHF INR PKR BTC].freeze

  def self.fetch
    Rails.cache.fetch("live_rates", expires_in: 10.minutes) do
      uri = URI("https://api.currencyfreaks.com/v2.0/rates/latest?symbols=#{SYMBOLS.join(',')}")
      response = Net::HTTP.get_response(uri, "X-apikey" => ENV.fetch("CURRENCYFREAKS_API_KEY"))
      data = JSON.parse(response.body)
      raise Error, "#{response.code}: #{data['message']}" unless response.is_a?(Net::HTTPSuccess)

      # Rates arrive as strings. BigDecimal keeps every digit, a float does not.
      data["rates"].transform_values { |rate| BigDecimal(rate) }
    end
  end

  # Every rate is quoted against USD, so divide two of them for any pair.
  def self.convert(amount, from:, to:)
    rates = fetch
    BigDecimal(amount.to_s) / rates.fetch(from) * rates.fetch(to)
  end
end
