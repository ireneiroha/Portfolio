package com.ezinne.portfolio.dto;

public class ScanResultItem {
    private String ingredient;
    private String risk;

    public ScanResultItem() {}
    public ScanResultItem(String ingredient, String risk) { this.ingredient = ingredient; this.risk = risk; }
    public String getIngredient() { return ingredient; }
    public void setIngredient(String ingredient) { this.ingredient = ingredient; }
    public String getRisk() { return risk; }
    public void setRisk(String risk) { this.risk = risk; }
}
