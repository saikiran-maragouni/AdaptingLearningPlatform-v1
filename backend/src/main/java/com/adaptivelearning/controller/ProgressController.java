package com.adaptivelearning.controller;

import com.adaptivelearning.service.ProgressService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgressController {
    
    private final ProgressService progressService;
    
    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }
    
    @PostMapping("/save")
    public Map<String, String> saveProgress(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        String topic = (String) request.get("topic");
        Integer score = Integer.valueOf(request.get("score").toString());
        Integer total = Integer.valueOf(request.get("total").toString());
        
        progressService.saveQuizProgress(studentId, topic, score, total);
        return Map.of("status", "Progress saved successfully");
    }
    
    @GetMapping("/analytics/{studentId}")
    public Map<String, Object> getAnalytics(@PathVariable Long studentId) {
        return progressService.getStudentAnalytics(studentId);
    }
}