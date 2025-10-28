package com.adaptivelearning.service;

import com.adaptivelearning.model.User;
import com.adaptivelearning.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class LearningStyleService {
    
    private final UserRepository userRepository;
    private final AIService aiService;
    
    public LearningStyleService(UserRepository userRepository, AIService aiService) {
        this.userRepository = userRepository;
        this.aiService = aiService;
    }
    
    public Map<String, Object> detectAndUpdateLearningStyle(Long studentId, List<String> preferences) {
        String detectedStyle = analyzeLearningStyle(preferences);
        
        // Update user's learning style
        User user = userRepository.findById(studentId).orElse(null);
        if (user != null) {
            user.setLearningStyle(User.LearningStyle.valueOf(detectedStyle));
            userRepository.save(user);
        }
        
        return Map.of(
            "learningStyle", detectedStyle,
            "description", getLearningStyleDescription(detectedStyle),
            "tips", getLearningStyleTips(detectedStyle)
        );
    }
    
    private String analyzeLearningStyle(List<String> preferences) {
        int visual = 0, auditory = 0, kinesthetic = 0, reading = 0;
        
        for (String pref : preferences) {
            switch (pref.toLowerCase()) {
                case "diagrams", "charts", "videos", "images", "colors" -> visual++;
                case "discussions", "music", "lectures", "sounds", "verbal" -> auditory++;
                case "hands-on", "movement", "practice", "experiments", "building" -> kinesthetic++;
                case "reading", "writing", "notes", "text", "lists" -> reading++;
            }
        }
        
        if (visual >= auditory && visual >= kinesthetic && visual >= reading) return "VISUAL";
        if (auditory >= kinesthetic && auditory >= reading) return "AUDITORY";
        if (kinesthetic >= reading) return "KINESTHETIC";
        return "READING_WRITING";
    }
    
    private String getLearningStyleDescription(String style) {
        return switch (style) {
            case "VISUAL" -> "You learn best through visual aids like diagrams, charts, and images.";
            case "AUDITORY" -> "You learn best through listening, discussions, and verbal explanations.";
            case "KINESTHETIC" -> "You learn best through hands-on activities and practical experience.";
            case "READING_WRITING" -> "You learn best through reading texts and writing notes.";
            default -> "Mixed learning style with various preferences.";
        };
    }
    
    private String getLearningStyleTips(String style) {
        return switch (style) {
            case "VISUAL" -> "Use mind maps, flowcharts, and color-coding. Watch educational videos.";
            case "AUDITORY" -> "Join study groups, use audio recordings, and explain concepts aloud.";
            case "KINESTHETIC" -> "Practice coding, build projects, and use interactive tutorials.";
            case "READING_WRITING" -> "Take detailed notes, create summaries, and read documentation.";
            default -> "Try different learning methods to find what works best for you.";
        };
    }
    
    public String generateAdaptiveContent(String topic, String learningStyle) {
        try {
            String prompt = String.format(
                "Create a brief explanation about '%s' for a %s learner. Keep it under 200 words.",
                topic, learningStyle.toLowerCase().replace("_", " ")
            );
            
            return aiService.getAIResponse(prompt);
        } catch (Exception e) {
            System.err.println("Adaptive content generation error: " + e.getMessage());
            return getDefaultAdaptiveContent(topic, learningStyle);
        }
    }
    
    private String getDefaultAdaptiveContent(String topic, String learningStyle) {
        return switch (learningStyle) {
            case "VISUAL" -> String.format("For %s: Try using diagrams, flowcharts, and visual aids. Create mind maps and use color coding to organize information.", topic);
            case "AUDITORY" -> String.format("For %s: Listen to podcasts, join discussions, and explain concepts out loud. Use audio recordings and verbal repetition.", topic);
            case "KINESTHETIC" -> String.format("For %s: Practice hands-on exercises, build projects, and use interactive tutorials. Learn by doing and experimenting.", topic);
            case "READING_WRITING" -> String.format("For %s: Read documentation, take detailed notes, and write summaries. Create lists and written explanations.", topic);
            default -> String.format("Study %s using multiple approaches: visual aids, practice exercises, reading, and discussion.", topic);
        };
    }
}