package com.adaptivelearning.controller;

import com.adaptivelearning.service.AIService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:3000")
public class AIController {
    
    private final AIService aiService;
    
    public AIController(AIService aiService) {
        this.aiService = aiService;
    }
    
    @PostMapping("/chat")
    public Map<String, String> chat(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");
        String aiResponse = aiService.getAIResponse(userMessage);
        return Map.of("response", aiResponse);
    }
    
    @PostMapping("/generate-quiz")
    public Map<String, Object> generateQuiz(@RequestBody Map<String, String> request) {
        String topic = request.get("topic");
        String difficulty = request.get("difficulty");
        String quiz = aiService.generateQuiz(topic, difficulty);
        return Map.of("quiz", quiz, "topic", topic);
    }
    
    @PostMapping("/submit-quiz")
    public Map<String, Object> submitQuiz(@RequestBody Map<String, Object> request) {
        @SuppressWarnings("unchecked")
        java.util.List<Integer> answers = (java.util.List<Integer>) request.get("answers");
        @SuppressWarnings("unchecked")
        java.util.List<Integer> correct = (java.util.List<Integer>) request.get("correct");
        
        int score = 0;
        for (int i = 0; i < answers.size() && i < correct.size(); i++) {
            if (answers.get(i).equals(correct.get(i))) {
                score++;
            }
        }
        
        double percentage = (double) score / correct.size() * 100;
        return Map.of("score", score, "total", correct.size(), "percentage", percentage);
    }
    
    @PostMapping("/learning-path")
    public Map<String, String> generateLearningPath(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        String currentTopic = (String) request.get("currentTopic");
        Double averageScore = Double.valueOf(request.get("averageScore").toString());
        
        String learningPath = aiService.generateLearningPath(studentId, currentTopic, averageScore);
        return Map.of("learningPath", learningPath);
    }
}