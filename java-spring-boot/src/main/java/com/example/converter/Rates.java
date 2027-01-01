package com.example.converter;

import java.math.BigDecimal;
import java.util.Map;

public record Rates(String date, String base, Map<String, BigDecimal> rates) {}
