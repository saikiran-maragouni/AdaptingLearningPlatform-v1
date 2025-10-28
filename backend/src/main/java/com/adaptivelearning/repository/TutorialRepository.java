package com.adaptivelearning.repository;

import com.adaptivelearning.model.Tutorial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TutorialRepository extends JpaRepository<Tutorial, Long> {
    List<Tutorial> findByProgrammingLanguage(String programmingLanguage);
    List<Tutorial> findByDifficulty(Tutorial.DifficultyLevel difficulty);
}