package com.adaptivelearning.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.*;

@Service
public class SimpleAIService {
    
    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final String API_KEY = "AIzaSyATz1nPZxGT1JtDq653bpauGDqz-OMUGKo";
    
    public SimpleAIService() {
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
            part.put("text", "You are a helpful learning assistant. " + userMessage);
            parts.add(part);
            
            content.put("parts", parts);
            contents.add(content);
            requestBody.put("contents", contents);
            
            String response = webClient.post()
                .uri("/models/gemini-2.0-flash-exp:generateContent?key=" + API_KEY)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
            
            JsonNode jsonResponse = objectMapper.readTree(response);
            String aiResponse = jsonResponse.path("candidates").get(0)
                .path("content").path("parts").get(0).path("text").asText();
            
            return aiResponse != null && !aiResponse.isEmpty() ? 
                aiResponse : "I'm here to help with your learning!";
            
        } catch (Exception e) {
            System.err.println("AI API Error: " + e.getMessage());
            return "I'm here to help with your learning!";
        }
    }
}