package com.ezinne.portfolio.service;

import com.ezinne.portfolio.dto.ScanResponse;
import com.ezinne.portfolio.dto.ScanResultItem;
import com.ezinne.portfolio.entity.Scan;
import com.ezinne.portfolio.repository.ScanRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ScanService {
    private final ScanRepository scanRepository;
    private static final Map<String, String> RISKY_INGREDIENTS = Map.of(
            "hydroquinone", "High",
            "mercury", "High",
            "parabens", "Medium",
            "fragrance", "Medium",
            "alcohol", "Low",
            "glycerin", "Low"
    );

    public ScanService(ScanRepository scanRepository) {
        this.scanRepository = scanRepository;
    }

    public ScanResponse analyze(String rawText) {
        List<String> tokens = Arrays.stream(rawText.toLowerCase().split(",|\\n|\\."))
                .map(String::trim)
                .filter(token -> !token.isBlank())
                .toList();

        List<ScanResultItem> results = new ArrayList<>();
        String overallRisk = "Unknown";
        for (String ingredient : tokens) {
            String risk = RISKY_INGREDIENTS.getOrDefault(ingredient, "Unknown");
            results.add(new ScanResultItem(ingredient, risk));
            overallRisk = maxRisk(overallRisk, risk);
        }

        scanRepository.save(new Scan(null, rawText, overallRisk));
        return new ScanResponse(rawText, overallRisk, results);
    }

    private String maxRisk(String current, String next) {
        Map<String, Integer> order = Map.of("Unknown", 0, "Low", 1, "Medium", 2, "High", 3);
        return order.get(next) > order.get(current) ? next : current;
    }
}
