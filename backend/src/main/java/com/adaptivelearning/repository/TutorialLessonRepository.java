package com.adaptivelearning.repository;

import com.adaptivelearning.model.TutorialLesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TutorialLessonRepository extends JpaRepository<TutorialLesson, Long> {
    List<TutorialLesson> findByTutorialIdOrderByLessonOrder(Long tutorialId);
}