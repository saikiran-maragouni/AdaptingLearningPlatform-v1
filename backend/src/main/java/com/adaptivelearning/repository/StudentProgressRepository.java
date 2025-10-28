package com.adaptivelearning.repository;

import com.adaptivelearning.model.StudentProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentProgressRepository extends JpaRepository<StudentProgress, Long> {
    List<StudentProgress> findByStudentId(Long studentId);
    Optional<StudentProgress> findByStudentIdAndLessonId(Long studentId, Long lessonId);
    
    @Query("SELECT AVG(sp.performanceScore) FROM StudentProgress sp WHERE sp.studentId = :studentId")
    Double getAveragePerformanceScore(@Param("studentId") Long studentId);
}