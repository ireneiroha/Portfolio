package com.ezinne.portfolio.controller;

import com.ezinne.portfolio.dto.ScanRequest;
import com.ezinne.portfolio.dto.ScanResponse;
import com.ezinne.portfolio.service.ScanService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scan")
public class ScanController {
    private final ScanService scanService;

    public ScanController(ScanService scanService) {
        this.scanService = scanService;
    }

    @PostMapping
    public ScanResponse analyze(@Valid @RequestBody ScanRequest request) {
        return scanService.analyze(request.getRawText());
    }
}
