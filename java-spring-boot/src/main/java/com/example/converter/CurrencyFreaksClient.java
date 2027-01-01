package com.example.converter;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class CurrencyFreaksClient {

    private final RestClient client;
    private final String symbols;

    public CurrencyFreaksClient(RestClient.Builder builder,
                                @Value("${currencyfreaks.api-key}") String apiKey,
                                @Value("${currencyfreaks.symbols}") String symbols) {
        this.client = builder
                .baseUrl("https://api.currencyfreaks.com/v2.0")
                .defaultHeader("X-apikey", apiKey)
                .build();
        this.symbols = symbols;
    }

    @Cacheable(cacheNames = "rates", sync = true)
    public Rates latest() {
        return client.get()
                .uri("/rates/latest?symbols={symbols}", symbols)
                .retrieve()
                .body(Rates.class);
    }
}
