package com.adaptivelearning.service;

import com.adaptivelearning.model.Tutorial;
import com.adaptivelearning.model.TutorialLesson;
import com.adaptivelearning.repository.TutorialRepository;
import com.adaptivelearning.repository.TutorialLessonRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class TutorialService {
    
    private final TutorialRepository tutorialRepository;
    private final TutorialLessonRepository lessonRepository;
    
    public TutorialService(TutorialRepository tutorialRepository, TutorialLessonRepository lessonRepository) {
        this.tutorialRepository = tutorialRepository;
        this.lessonRepository = lessonRepository;
    }
    
    public List<Map<String, Object>> getAllTutorials() {
        List<Tutorial> tutorials = tutorialRepository.findAll();
        
        return tutorials.stream().map(tutorial -> {
            Map<String, Object> tutorialMap = new java.util.HashMap<>();
            tutorialMap.put("id", tutorial.getId());
            tutorialMap.put("title", tutorial.getTitle());
            tutorialMap.put("description", tutorial.getDescription());
            tutorialMap.put("programmingLanguage", tutorial.getProgrammingLanguage());
            tutorialMap.put("difficulty", tutorial.getDifficulty().toString());
            tutorialMap.put("estimatedDuration", tutorial.getEstimatedDuration());
            tutorialMap.put("lessonCount", tutorial.getLessonCount());
            tutorialMap.put("iconColor", tutorial.getIconColor());
            return tutorialMap;
        }).collect(Collectors.toList());
    }
    
    public List<Map<String, Object>> getTutorialLessons(Long tutorialId) {
        List<TutorialLesson> lessons = lessonRepository.findByTutorialIdOrderByLessonOrder(tutorialId);
        
        return lessons.stream().map(lesson -> {
            Map<String, Object> lessonMap = new java.util.HashMap<>();
            lessonMap.put("id", lesson.getId());
            lessonMap.put("title", lesson.getTitle());
            lessonMap.put("lessonOrder", lesson.getLessonOrder());
            lessonMap.put("estimatedDuration", lesson.getEstimatedDuration());
            return lessonMap;
        }).collect(Collectors.toList());
    }
    
    public Map<String, Object> getLessonDetails(Long lessonId) {
        TutorialLesson lesson = lessonRepository.findById(lessonId).orElse(null);
        
        if (lesson == null) {
            return Map.of("error", "Lesson not found");
        }
        
        Map<String, Object> lessonMap = new java.util.HashMap<>();
        lessonMap.put("id", lesson.getId());
        lessonMap.put("title", lesson.getTitle());
        lessonMap.put("content", lesson.getContent());
        lessonMap.put("codeExample", lesson.getCodeExample() != null ? lesson.getCodeExample() : "");
        lessonMap.put("lessonOrder", lesson.getLessonOrder());
        lessonMap.put("estimatedDuration", lesson.getEstimatedDuration());
        lessonMap.put("tutorialId", lesson.getTutorialId());
        
        return lessonMap;
    }
}