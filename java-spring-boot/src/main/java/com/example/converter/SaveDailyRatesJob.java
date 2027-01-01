package com.example.converter;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class SaveDailyRatesJob {

    private final CurrencyFreaksClient client;

    public SaveDailyRatesJob(CurrencyFreaksClient client) {
        this.client = client;
    }

    @Scheduled(cron = "0 30 1 * * *", zone = "UTC")
    public void run() throws IOException {
        Rates rates = client.latest();
        String day = rates.date().substring(0, 10);
        var lines = rates.rates().entrySet().stream()
                .map(e -> e.getKey() + "," + e.getValue().toPlainString())
                .toList();

        Files.createDirectories(Path.of("rates"));
        Files.write(Path.of("rates", day + ".csv"), lines);
    }
}
