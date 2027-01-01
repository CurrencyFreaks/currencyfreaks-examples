package com.example.converter;

import java.math.BigDecimal;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.client.RestClientException;

@Controller
public class ConverterController {

    private static final Logger log = LoggerFactory.getLogger(ConverterController.class);

    private final ConversionService conversions;
    private final List<String> currencies;

    public ConverterController(ConversionService conversions,
                               @Value("${currencyfreaks.symbols}") List<String> currencies) {
        this.conversions = conversions;
        this.currencies = currencies;
    }

    @GetMapping("/")
    public String index(@RequestParam(defaultValue = "100") String amount,
                        @RequestParam(defaultValue = "USD") String from,
                        @RequestParam(defaultValue = "EUR") String to,
                        Model model) {
        model.addAttribute("currencies", currencies);
        model.addAttribute("amount", amount);
        model.addAttribute("from", from);
        model.addAttribute("to", to);
        try {
            model.addAttribute("conversion", conversions.convert(new BigDecimal(amount), from, to));
        } catch (NumberFormatException e) {
            model.addAttribute("error", "Enter a valid amount.");
        } catch (IllegalArgumentException e) {
            model.addAttribute("error", e.getMessage());
        } catch (RestClientException e) {
            log.error("Could not load the exchange rates", e);
            model.addAttribute("error", "Exchange rates are unavailable right now. Please try again.");
        }
        return "index";
    }
}
