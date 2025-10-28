import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Adaptive Learning API calls
export const adaptiveLearningAPI = {
  // Get personalized explanation
  getPersonalizedExplanation: (studentId, topic) =>
    api.get(`/adaptive/explanation/${studentId}?topic=${encodeURIComponent(topic)}`),

  // Generate adaptive quiz
  generateAdaptiveQuiz: (studentId, topic, questionCount = 5) =>
    api.post(`/adaptive/quiz/generate/${studentId}?topic=${encodeURIComponent(topic)}&questionCount=${questionCount}`),

  // Generate personalized feedback
  generatePersonalizedFeedback: (studentId, feedbackData) =>
    api.post(`/adaptive/feedback/${studentId}`, feedbackData),

  // Update learning progress
  updateProgress: (studentId, progressData) =>
    api.post(`/adaptive/progress/${studentId}`, progressData),

  // Get learning path recommendations
  getLearningPathRecommendations: (studentId) =>
    api.get(`/adaptive/recommendations/${studentId}`),

  // Get student analytics
  getStudentAnalytics: (studentId) =>
    api.get(`/adaptive/analytics/${studentId}`),
};

// Course Management API calls
export const courseAPI = {
  // Get all courses
  getAllCourses: () => api.get('/courses'),

  // Get course by ID
  getCourseById: (courseId) => api.get(`/courses/${courseId}`),

  // Get lessons for a course
  getCourseLessons: (courseId) => api.get(`/courses/${courseId}/lessons`),

  // Get lesson by ID
  getLessonById: (lessonId) => api.get(`/lessons/${lessonId}`),
};

// Quiz API calls
export const quizAPI = {
  // Get quiz by lesson ID
  getQuizByLessonId: (lessonId) => api.get(`/quizzes/lesson/${lessonId}`),

  // Submit quiz attempt
  submitQuizAttempt: (quizId, answers) =>
    api.post(`/quizzes/${quizId}/submit`, { answers }),

  // Get quiz results
  getQuizResults: (attemptId) => api.get(`/quiz-attempts/${attemptId}/results`),
};

// User API calls
export const userAPI = {
  // Get user profile
  getUserProfile: (userId) => api.get(`/users/${userId}`),

  // Update user profile
  updateUserProfile: (userId, profileData) =>
    api.put(`/users/${userId}`, profileData),

  // Update learning style
  updateLearningStyle: (userId, learningStyle) =>
    api.patch(`/users/${userId}/learning-style`, { learningStyle }),
};

// Analytics API calls
export const analyticsAPI = {
  // Get dashboard analytics
  getDashboardAnalytics: (studentId) =>
    api.get(`/analytics/dashboard/${studentId}`),

  // Get performance trends
  getPerformanceTrends: (studentId, period = '30d') =>
    api.get(`/analytics/performance/${studentId}?period=${period}`),

  // Get learning insights
  getLearningInsights: (studentId) =>
    api.get(`/analytics/insights/${studentId}`),
};

export default api;