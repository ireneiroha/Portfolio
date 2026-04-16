package com.ezinne.portfolio.dto;

import java.util.List;

public class ScanResponse {
    private String extractedText;
    private String overallRisk;
    private List<ScanResultItem> results;

    public ScanResponse() {}
    public ScanResponse(String extractedText, String overallRisk, List<ScanResultItem> results) {
        this.extractedText = extractedText; this.overallRisk = overallRisk; this.results = results;
    }
    public String getExtractedText() { return extractedText; }
    public void setExtractedText(String extractedText) { this.extractedText = extractedText; }
    public String getOverallRisk() { return overallRisk; }
    public void setOverallRisk(String overallRisk) { this.overallRisk = overallRisk; }
    public List<ScanResultItem> getResults() { return results; }
    public void setResults(List<ScanResultItem> results) { this.results = results; }
}
