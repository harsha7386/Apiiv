package com.apiiv.controller;

import com.apiiv.model.Inquiry;
import com.apiiv.repository.InquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class InquiryController {
    
    @Autowired
    private InquiryRepository inquiryRepository;
    
    // Health check
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "APIIV Backend is running!");
        return ResponseEntity.ok(response);
    }
    
    // Get all inquiries
    @GetMapping("/inquiries")
    public ResponseEntity<List<Inquiry>> getAllInquiries() {
        try {
            List<Inquiry> inquiries = inquiryRepository.findAllOrderByCreatedAtDesc();
            System.out.println("✅ Retrieved " + inquiries.size() + " inquiries");
            return ResponseEntity.ok(inquiries);
        } catch (Exception e) {
            System.err.println("❌ Error retrieving inquiries: " + e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Create new inquiry
    @PostMapping("/inquiries")
    public ResponseEntity<Map<String, Object>> createInquiry(@Valid @RequestBody Inquiry inquiry) {
        try {
            Inquiry savedInquiry = inquiryRepository.save(inquiry);
            System.out.println("✅ New inquiry saved: " + savedInquiry.getName() + " (" + savedInquiry.getEmail() + ")");
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("inquiry", savedInquiry);
            response.put("message", "Inquiry saved successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("❌ Error saving inquiry: " + e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", e.getMessage());
            
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    // Update inquiry status
    @PutMapping("/inquiries/{id}")
    public ResponseEntity<Map<String, Object>> updateInquiry(@PathVariable Long id, @RequestBody Map<String, String> updates) {
        try {
            Optional<Inquiry> optionalInquiry = inquiryRepository.findById(id);
            
            if (optionalInquiry.isPresent()) {
                Inquiry inquiry = optionalInquiry.get();
                
                if (updates.containsKey("status")) {
                    inquiry.setStatus(updates.get("status"));
                }
                
                Inquiry updatedInquiry = inquiryRepository.save(inquiry);
                System.out.println("✅ Inquiry updated: " + updatedInquiry.getName() + " - Status: " + updatedInquiry.getStatus());
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("inquiry", updatedInquiry);
                
                return ResponseEntity.ok(response);
            } else {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("error", "Inquiry not found");
                
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            System.err.println("❌ Error updating inquiry: " + e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", e.getMessage());
            
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    // Delete inquiry
    @DeleteMapping("/inquiries/{id}")
    public ResponseEntity<Map<String, Object>> deleteInquiry(@PathVariable Long id) {
        try {
            if (inquiryRepository.existsById(id)) {
                inquiryRepository.deleteById(id);
                System.out.println("✅ Inquiry deleted: ID " + id);
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Inquiry deleted successfully");
                
                return ResponseEntity.ok(response);
            } else {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("error", "Inquiry not found");
                
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            System.err.println("❌ Error deleting inquiry: " + e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("error", e.getMessage());
            
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    // Get inquiry statistics
    @GetMapping("/inquiries/stats")
    public ResponseEntity<Map<String, Long>> getStats() {
        try {
            Map<String, Long> stats = new HashMap<>();
            stats.put("total", inquiryRepository.count());
            stats.put("new", inquiryRepository.countByStatus("new"));
            stats.put("inProgress", inquiryRepository.countByStatus("in-progress"));
            stats.put("completed", inquiryRepository.countByStatus("completed"));
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            System.err.println("❌ Error getting stats: " + e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
}