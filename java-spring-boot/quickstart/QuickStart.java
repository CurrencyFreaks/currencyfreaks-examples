import com.google.gson.Gson;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Map;

public class QuickStart {
    record Rates(String date, String base, Map<String, BigDecimal> rates) {}

    public static void main(String[] args) throws Exception {
        var request = HttpRequest.newBuilder(URI.create("https://open-rates.currencyfreaks.com/rates?base=USD"))
                .timeout(Duration.ofSeconds(10))
                .build();
        var response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new IllegalStateException("HTTP " + response.statusCode() + ": " + response.body());
        }

        var data = new Gson().fromJson(response.body(), Rates.class);
        var euros = new BigDecimal("100").multiply(data.rates().get("EUR")).setScale(2, RoundingMode.HALF_EVEN);
        System.out.println(data.date() + ": 100 USD = " + euros + " EUR");
    }
}
