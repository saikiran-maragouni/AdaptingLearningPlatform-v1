package com.adaptivelearning.service;

import com.adaptivelearning.model.StudentProgress;
import com.adaptivelearning.repository.StudentProgressRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class ProgressService {
    
    private final StudentProgressRepository progressRepository;
    
    public ProgressService(StudentProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }
    
    public void saveQuizProgress(Long studentId, String topic, Integer score, Integer total) {
        StudentProgress progress = new StudentProgress();
        progress.setStudentId(studentId);
        progress.setLessonId(1L); // Default lesson ID
        progress.setPerformanceScore((double) score / total * 100);
        progress.setCompletionPercentage(100.0);
        progress.setTimeSpent(10); // Default 10 minutes
        
        progressRepository.save(progress);
    }
    
    public Map<String, Object> getStudentAnalytics(Long studentId) {
        List<StudentProgress> progressList = progressRepository.findByStudentId(studentId);
        
        if (progressList.isEmpty()) {
            return Map.of(
                "totalQuizzes", 0,
                "averageScore", 0.0,
                "totalTimeSpent", 0,
                "recentScores", List.of(),
                "progressTrend", "No data available"
            );
        }
        
        double averageScore = progressList.stream()
            .mapToDouble(StudentProgress::getPerformanceScore)
            .average()
            .orElse(0.0);
        
        int totalTime = progressList.stream()
            .mapToInt(StudentProgress::getTimeSpent)
            .sum();
        
        List<Double> recentScores = progressList.stream()
            .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
            .limit(5)
            .map(StudentProgress::getPerformanceScore)
            .toList();
        
        String trend = "Stable";
        if (recentScores.size() >= 2) {
            double firstScore = recentScores.get(recentScores.size() - 1);
            double lastScore = recentScores.get(0);
            if (lastScore > firstScore + 10) trend = "Improving";
            else if (lastScore < firstScore - 10) trend = "Declining";
        }
        
        return Map.of(
            "totalQuizzes", progressList.size(),
            "averageScore", Math.round(averageScore * 10.0) / 10.0,
            "totalTimeSpent", totalTime,
            "recentScores", recentScores,
            "progressTrend", trend
        );
    }
}