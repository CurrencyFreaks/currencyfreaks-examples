package com.example.converter;

import java.math.BigDecimal;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;

@RestController
public class ConverterApi {

    private static final Logger log = LoggerFactory.getLogger(ConverterApi.class);

    private final ConversionService conversions;

    public ConverterApi(ConversionService conversions) {
        this.conversions = conversions;
    }

    @GetMapping("/api/convert")
    public ConversionService.Conversion convert(@RequestParam BigDecimal amount,
                                                @RequestParam String from,
                                                @RequestParam String to) {
        return conversions.convert(amount, from.toUpperCase(), to.toUpperCase());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ProblemDetail unsupportedCurrency(IllegalArgumentException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, e.getMessage());
    }

    @ExceptionHandler(RestClientException.class)
    public ProblemDetail ratesUnavailable(RestClientException e) {
        log.error("Could not load the exchange rates", e);
        return ProblemDetail.forStatusAndDetail(HttpStatus.SERVICE_UNAVAILABLE, "Exchange rates are unavailable.");
    }
}
