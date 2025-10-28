package com.adaptivelearning.service;

import com.adaptivelearning.model.StudyMaterial;
import com.adaptivelearning.repository.StudyMaterialRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class StudyMaterialService {
    
    private final StudyMaterialRepository materialRepository;
    
    public StudyMaterialService(StudyMaterialRepository materialRepository) {
        this.materialRepository = materialRepository;
    }
    
    public List<Map<String, Object>> getStudentMaterials(Long studentId) {
        List<StudyMaterial> materials = materialRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
        
        return materials.stream().map(material -> {
            Map<String, Object> materialMap = new java.util.HashMap<>();
            materialMap.put("id", material.getId());
            materialMap.put("title", material.getTitle());
            materialMap.put("description", material.getDescription() != null ? material.getDescription() : "");
            materialMap.put("type", material.getType().toString());
            materialMap.put("url", material.getFileUrl() != null ? material.getFileUrl() : "");
            materialMap.put("subject", material.getSubject() != null ? material.getSubject() : "");
            materialMap.put("isFavorite", material.getIsFavorite());
            materialMap.put("createdAt", material.getCreatedAt().toString());
            return materialMap;
        }).collect(java.util.stream.Collectors.toList());
    }
    
    public void addMaterial(Long studentId, String title, String description, String type, String url, String subject) {
        StudyMaterial material = new StudyMaterial();
        material.setStudentId(studentId);
        material.setTitle(title);
        material.setDescription(description);
        material.setType(StudyMaterial.MaterialType.valueOf(type.toUpperCase()));
        material.setFileUrl(url);
        material.setSubject(subject);
        
        materialRepository.save(material);
    }
    
    public void toggleFavorite(Long materialId) {
        StudyMaterial material = materialRepository.findById(materialId).orElse(null);
        if (material != null) {
            material.setIsFavorite(!material.getIsFavorite());
            materialRepository.save(material);
        }
    }
    
    public void deleteMaterial(Long materialId) {
        materialRepository.deleteById(materialId);
    }
}