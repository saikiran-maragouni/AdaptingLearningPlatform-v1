package com.adaptivelearning.repository;

import com.adaptivelearning.model.StudyMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudyMaterialRepository extends JpaRepository<StudyMaterial, Long> {
    List<StudyMaterial> findByStudentId(Long studentId);
    List<StudyMaterial> findByStudentIdAndSubject(Long studentId, String subject);
    List<StudyMaterial> findByStudentIdAndType(Long studentId, StudyMaterial.MaterialType type);
    List<StudyMaterial> findByStudentIdAndIsFavorite(Long studentId, Boolean isFavorite);
    List<StudyMaterial> findByStudentIdOrderByCreatedAtDesc(Long studentId);
}