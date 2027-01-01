package com.example.converter;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Currency;
import org.springframework.stereotype.Service;

@Service
public class ConversionService {

    public record Conversion(BigDecimal amount, String from, String to, BigDecimal result, String date) {}

    private static final BigDecimal MAX_AMOUNT = new BigDecimal("1000000000000");

    private final CurrencyFreaksClient client;

    public ConversionService(CurrencyFreaksClient client) {
        this.client = client;
    }

    public Conversion convert(BigDecimal amount, String from, String to) {
        if (amount.signum() < 0 || amount.compareTo(MAX_AMOUNT) > 0 || amount.scale() > 10) {
            throw new IllegalArgumentException("Enter an amount from 0 to 1 trillion.");
        }
        Rates rates = client.latest();
        BigDecimal result = amount
                .multiply(rateFor(to, rates))
                .divide(rateFor(from, rates), decimalsFor(to), RoundingMode.HALF_EVEN);
        return new Conversion(amount, from, to, result, rates.date());
    }

    private BigDecimal rateFor(String code, Rates rates) {
        if (code.equals(rates.base())) {
            return BigDecimal.ONE;
        }
        BigDecimal rate = rates.rates().get(code);
        if (rate == null) {
            throw new IllegalArgumentException("Unsupported currency: " + code);
        }
        return rate;
    }

    // 2 for EUR, 0 for JPY, 3 for KWD. Codes that Java has no decimals for, such as crypto and metals, get 8.
    private int decimalsFor(String code) {
        try {
            int digits = Currency.getInstance(code).getDefaultFractionDigits();
            return digits >= 0 ? digits : 8;
        } catch (IllegalArgumentException e) {
            return 8;
        }
    }
}
