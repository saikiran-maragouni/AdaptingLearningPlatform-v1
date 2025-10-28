package com.adaptivelearning.service;

import com.adaptivelearning.model.User;
import com.adaptivelearning.model.UserProfile;
import com.adaptivelearning.repository.UserRepository;
import com.adaptivelearning.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private UserProfileRepository userProfileRepository;
    
    public User createUser(String username, String email, String password, String firstName, String lastName) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(password);
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setRole(User.Role.STUDENT);
        user.setLearningStyle(User.LearningStyle.VISUAL);
        user.setIsActive(true);
        
        User savedUser = userRepository.save(user);
        
        // Create default profile
        UserProfile profile = new UserProfile();
        profile.setUser(savedUser);
        userProfileRepository.save(profile);
        
        return savedUser;
    }
    
    public User authenticateUser(String username, String password) {
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.getPassword().equals(password)) {
                return user;
            }
        }
        return null;
    }
    
    public boolean existsByUsername(String username) {
        return userRepository.findByUsername(username).isPresent();
    }
    
    public boolean existsByEmail(String email) {
        return userRepository.findByEmail(email).isPresent();
    }
    
    public User findById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
    
    public UserProfile getUserProfile(Long userId) {
        return userProfileRepository.findByUserId(userId);
    }
    
    public UserProfile updateProfile(Long userId, UserProfile profileData) {
        UserProfile profile = userProfileRepository.findByUserId(userId);
        if (profile != null) {
            profile.setBio(profileData.getBio());
            profile.setPreferredLanguage(profileData.getPreferredLanguage());
            profile.setTimezone(profileData.getTimezone());
            profile.setDailyGoalMinutes(profileData.getDailyGoalMinutes());
            profile.setEmailNotifications(profileData.getEmailNotifications());
            profile.setPushNotifications(profileData.getPushNotifications());
            return userProfileRepository.save(profile);
        }
        return null;
    }
}