package com.adaptivelearning.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.*;

@Service
public class AIService {
   
    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final String API_KEY = "AIzaSyATz1nPZxGT1JtDq653bpauGDqz-OMUGKo";
   
    public AIService() {
        this.webClient = WebClient.builder()
            .baseUrl("https://generativelanguage.googleapis.com/v1beta")
            .defaultHeader("Content-Type", "application/json")
            .build();
        this.objectMapper = new ObjectMapper();
    }
   
    public String getAIResponse(String userMessage) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
           
            List<Map<String, Object>> contents = new ArrayList<>();
            Map<String, Object> content = new HashMap<>();
           
            List<Map<String, String>> parts = new ArrayList<>();
            Map<String, String> part = new HashMap<>();
            part.put("text", "You are a helpful learning tutor. Provide clear, educational responses. Question: " + userMessage);
            parts.add(part);
           
            content.put("parts", parts);
            contents.add(content);
            requestBody.put("contents", contents);
           
            String response = webClient.post()
                .uri("/models/gemini-2.5-flash:generateContent?key=" + API_KEY)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
           
            JsonNode jsonResponse = objectMapper.readTree(response);
            String aiResponse = jsonResponse.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
           
            if (aiResponse != null && !aiResponse.isEmpty()) {
                return aiResponse;
            } else {
                return "I'm here to help! What can I assist you with today?";
            }
           
        } catch (Exception e) {
            System.err.println("Gemini API Error: " + e.getMessage());
            return "I'm here to help! What can I assist you with today?";
        }
    }
    
    public String generateQuiz(String topic, String difficulty) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
           
            List<Map<String, Object>> contents = new ArrayList<>();
            Map<String, Object> content = new HashMap<>();
           
            List<Map<String, String>> parts = new ArrayList<>();
            Map<String, String> part = new HashMap<>();
            
            String prompt = String.format(
                "Generate exactly 10 multiple choice questions about '%s' at %s difficulty level. " +
                "Return ONLY valid JSON array with no extra text: " +
                "[{\"question\":\"What is a variable?\",\"options\":[\"A storage location\",\"A function\",\"A loop\",\"A condition\"],\"correct\":0}] " +
                "Each question must have exactly 4 options and correct answer index (0-3). JSON only, no markdown.",
                topic, difficulty
            );
            
            part.put("text", prompt);
            parts.add(part);
           
            content.put("parts", parts);
            contents.add(content);
            requestBody.put("contents", contents);
           
            String response = webClient.post()
                .uri("/models/gemini-2.5-flash:generateContent?key=" + API_KEY)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
           
            JsonNode jsonResponse = objectMapper.readTree(response);
            String aiResponse = jsonResponse.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
           
            if (aiResponse != null && !aiResponse.isEmpty()) {
                // Clean the response to ensure it's valid JSON
                String cleanResponse = aiResponse.trim();
                if (cleanResponse.startsWith("```json")) {
                    cleanResponse = cleanResponse.substring(7);
                }
                if (cleanResponse.endsWith("```")) {
                    cleanResponse = cleanResponse.substring(0, cleanResponse.length() - 3);
                }
                return cleanResponse.trim();
            } else {
                return "Unable to generate quiz at this time.";
            }
           
        } catch (Exception e) {
            System.err.println("Quiz Generation Error: " + e.getMessage());
            return "Unable to generate quiz at this time.";
        }
    }
    
    public String generateLearningPath(Long studentId, String currentTopic, Double averageScore) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
           
            List<Map<String, Object>> contents = new ArrayList<>();
            Map<String, Object> content = new HashMap<>();
           
            List<Map<String, String>> parts = new ArrayList<>();
            Map<String, String> part = new HashMap<>();
            
            String performanceLevel;
            if (averageScore >= 80) performanceLevel = "excellent";
            else if (averageScore >= 60) performanceLevel = "good";
            else performanceLevel = "needs improvement";
            
            String prompt = String.format(
                "You are an AI learning advisor. A student has been studying '%s' with %s performance (%.1f%% average). " +
                "Provide a personalized learning path with 5 specific next steps. " +
                "Include: 1) Topics to review 2) New topics to learn 3) Practice suggestions 4) Study tips 5) Resources. " +
                "Make it encouraging and actionable.",
                currentTopic, performanceLevel, averageScore
            );
            
            part.put("text", prompt);
            parts.add(part);
           
            content.put("parts", parts);
            contents.add(content);
            requestBody.put("contents", contents);
           
            String response = webClient.post()
                .uri("/models/gemini-2.5-flash:generateContent?key=" + API_KEY)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
           
            JsonNode jsonResponse = objectMapper.readTree(response);
            String aiResponse = jsonResponse.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
           
            if (aiResponse != null && !aiResponse.isEmpty()) {
                return aiResponse;
            } else {
                return "Continue practicing and reviewing your current topics. Focus on areas where you scored lower.";
            }
           
        } catch (Exception e) {
            System.err.println("Learning Path Generation Error: " + e.getMessage());
            return "Continue practicing and reviewing your current topics. Focus on areas where you scored lower.";
        }
    }
}