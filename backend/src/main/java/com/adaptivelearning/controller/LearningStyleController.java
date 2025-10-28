package com.adaptivelearning.controller;

import com.adaptivelearning.service.LearningStyleService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/learning-style")
@CrossOrigin(origins = "http://localhost:3000")
public class LearningStyleController {
    
    private final LearningStyleService learningStyleService;
    
    public LearningStyleController(LearningStyleService learningStyleService) {
        this.learningStyleService = learningStyleService;
    }
    
    @PostMapping("/detect")
    public Map<String, Object> detectLearningStyle(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        @SuppressWarnings("unchecked")
        java.util.List<String> preferences = (java.util.List<String>) request.get("preferences");
        
        return learningStyleService.detectAndUpdateLearningStyle(studentId, preferences);
    }
    
    @PostMapping("/adaptive-content")
    public Map<String, String> getAdaptiveContent(@RequestBody Map<String, String> request) {
        String topic = request.get("topic");
        String learningStyle = request.get("learningStyle");
        
        String content = learningStyleService.generateAdaptiveContent(topic, learningStyle);
        return Map.of("content", content);
    }
}