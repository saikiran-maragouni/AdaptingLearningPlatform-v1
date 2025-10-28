package com.adaptivelearning.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = "http://localhost:3000")
public class TestController {
    
    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Hello from Adaptive Learning Platform!");
    }
    
    @GetMapping("/ai")
    public Map<String, String> testAI() {
        return Map.of("response", "AI service is working!");
    }
}