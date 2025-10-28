package com.adaptivelearning.controller;

import com.adaptivelearning.service.TutorialService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tutorials")
@CrossOrigin(origins = "http://localhost:3000")
public class TutorialController {
    
    private final TutorialService tutorialService;
    
    public TutorialController(TutorialService tutorialService) {
        this.tutorialService = tutorialService;
    }
    
    @GetMapping
    public List<Map<String, Object>> getAllTutorials() {
        return tutorialService.getAllTutorials();
    }
    
    @GetMapping("/{tutorialId}/lessons")
    public List<Map<String, Object>> getTutorialLessons(@PathVariable Long tutorialId) {
        return tutorialService.getTutorialLessons(tutorialId);
    }
    
    @GetMapping("/lesson/{lessonId}")
    public Map<String, Object> getLessonDetails(@PathVariable Long lessonId) {
        return tutorialService.getLessonDetails(lessonId);
    }
}