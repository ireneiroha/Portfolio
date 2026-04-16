package com.ezinne.portfolio.controller;

import com.ezinne.portfolio.dto.ContactRequest;
import com.ezinne.portfolio.service.ContactService;
import jakarta.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/contact")
public class ContactController {
    private static final Logger logger = LoggerFactory.getLogger(ContactController.class);
    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitContact(@Valid @RequestBody ContactRequest request) {
        logger.info("ContactController: Received POST /api/contact from " + request.getEmail() + " (" + request.getName() + "): " + request.getMessage());
        
        contactService.saveContact(request);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Message sent successfully! I'll get back to you within 24 hours.");
        logger.info("Contact form processed successfully for " + request.getEmail());
        return ResponseEntity.ok(response);
    }
}
