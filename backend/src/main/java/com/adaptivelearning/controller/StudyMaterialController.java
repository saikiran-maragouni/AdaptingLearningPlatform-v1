package com.adaptivelearning.controller;

import com.adaptivelearning.service.StudyMaterialService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/materials")
@CrossOrigin(origins = "http://localhost:3000")
public class StudyMaterialController {
    
    private final StudyMaterialService studyMaterialService;
    
    public StudyMaterialController(StudyMaterialService studyMaterialService) {
        this.studyMaterialService = studyMaterialService;
    }
    
    @GetMapping("/{studentId}")
    public List<Map<String, Object>> getMaterials(@PathVariable Long studentId) {
        return studyMaterialService.getStudentMaterials(studentId);
    }
    
    @PostMapping("/add")
    public Map<String, String> addMaterial(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        String title = (String) request.get("title");
        String description = (String) request.get("description");
        String type = (String) request.get("type");
        String url = (String) request.get("url");
        String subject = (String) request.get("subject");
        
        studyMaterialService.addMaterial(studentId, title, description, type, url, subject);
        return Map.of("status", "Material added successfully");
    }
    
    @PostMapping("/favorite/{materialId}")
    public Map<String, String> toggleFavorite(@PathVariable Long materialId) {
        studyMaterialService.toggleFavorite(materialId);
        return Map.of("status", "Favorite status updated");
    }
    
    @DeleteMapping("/{materialId}")
    public Map<String, String> deleteMaterial(@PathVariable Long materialId) {
        studyMaterialService.deleteMaterial(materialId);
        return Map.of("status", "Material deleted successfully");
    }
}