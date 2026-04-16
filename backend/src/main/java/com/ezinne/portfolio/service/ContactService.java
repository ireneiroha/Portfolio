package com.ezinne.portfolio.service;

import com.ezinne.portfolio.dto.ContactRequest;
import com.ezinne.portfolio.entity.Contact;
import com.ezinne.portfolio.repository.ContactRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {
    private static final Logger logger = LoggerFactory.getLogger(ContactService.class);
    
    private final ContactRepository contactRepository;
    private final JavaMailSender mailSender;

    @Value("${portfolio.mail.to:ireneiroha@gmail.com}")
    private String mailTo;

    @Value("${spring.mail.username:}")
    private String fromEmail;

    public ContactService(ContactRepository contactRepository, JavaMailSender mailSender) {
        this.contactRepository = contactRepository;
        this.mailSender = mailSender;
    }

    public Contact saveContact(ContactRequest request) {
        logger.info("ContactService: Saving contact from {} ({})", request.getEmail(), request.getName());
        Contact contact = new Contact(null, request.getName(), request.getEmail(), request.getMessage());
        Contact saved = contactRepository.save(contact);
        logger.info("ContactService: Saved contact ID={} from {}", saved.getId(), request.getEmail());
        
        if (fromEmail != null && !fromEmail.isBlank()) {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(mailTo);
            message.setSubject("New portfolio message from " + request.getName());
            message.setText("Name: " + request.getName() + "\\nEmail: " + request.getEmail() + "\\nMessage: " + request.getMessage());
            try {
                mailSender.send(message);
                logger.info("ContactService: Email sent successfully to {}", mailTo);
            } catch (Exception e) {
                logger.warn("ContactService: Failed to send email to {}: {}", mailTo, e.getMessage());
                // Keep contact persistence successful even if mail fails
            }
        } else {
            logger.info("ContactService: No mail config (fromEmail empty), skipping email send");
        }
        return saved;
    }
}

