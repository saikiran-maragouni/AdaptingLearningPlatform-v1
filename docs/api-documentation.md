# API Documentation - Adaptive Learning Platform

## Base URL
```
http://localhost:8080/api
```

## Authentication
All API endpoints require JWT authentication except for login and registration.

**Header:**
```
Authorization: Bearer <jwt_token>
```

## Adaptive Learning Endpoints

### 1. Get Personalized Explanation

**GET** `/adaptive/explanation/{studentId}`

Generate AI-powered personalized explanations based on student's learning style.

**Parameters:**
- `studentId` (path): Student ID
- `topic` (query): Topic to explain

**Response:**
```json
{
  "explanation": "Personalized explanation text tailored to student's learning style..."
}
```

**Example:**
```bash
curl -X GET "http://localhost:8080/api/adaptive/explanation/3?topic=variables" \
  -H "Authorization: Bearer <token>"
```

### 2. Generate Adaptive Quiz

**POST** `/adaptive/quiz/generate/{studentId}`

Generate AI-powered adaptive quizzes based on student performance and learning style.

**Parameters:**
- `studentId` (path): Student ID
- `topic` (query): Quiz topic
- `questionCount` (query, optional): Number of questions (default: 5)

**Response:**
```json
{
  "questions": [
    {
      "question": "What is a variable?",
      "options": ["A", "B", "C", "D"],
      "correct_answer": "A",
      "explanation": "Variables store data values..."
    }
  ],
  "topic": "variables",
  "studentId": 3
}
```

### 3. Generate Personalized Feedback

**POST** `/adaptive/feedback/{studentId}`

Generate AI-powered personalized feedback for student answers.

**Request Body:**
```json
{
  "studentAnswer": "Student's answer text",
  "correctAnswer": "Correct answer text",
  "isCorrect": false
}
```

**Response:**
```json
{
  "feedback": "Great attempt! Here's how you can improve..."
}
```

### 4. Update Learning Progress

**POST** `/adaptive/progress/{studentId}`

Update student's learning progress and trigger adaptive content adjustments.

**Request Body:**
```json
{
  "lessonId": 1,
  "completionPercentage": 75.0,
  "performanceScore": 85.0,
  "timeSpent": 30
}
```

**Response:**
```json
{
  "status": "Progress updated successfully"
}
```

### 5. Get Learning Path Recommendations

**GET** `/adaptive/recommendations/{studentId}`

Get AI-powered learning path recommendations based on student progress.

**Response:**
```json
{
  "recommendations": "Based on your progress, I recommend focusing on..."
}
```

### 6. Get Student Analytics

**GET** `/adaptive/analytics/{studentId}`

Get comprehensive analytics for a student's learning journey.

**Response:**
```json
{
  "totalLessons": 15,
  "completedLessons": 8,
  "completionRate": 53.33,
  "averageScore": 85.0,
  "totalTimeSpent": 240,
  "lastActivity": "2024-01-15T10:30:00"
}
```

## Course Management Endpoints

### 1. Get All Courses

**GET** `/courses`

**Response:**
```json
[
  {
    "id": 1,
    "title": "Introduction to Programming",
    "description": "Learn programming fundamentals",
    "difficulty": "BEGINNER",
    "estimatedDuration": 480,
    "instructor": {
      "id": 2,
      "name": "John Smith"
    }
  }
]
```

### 2. Get Course by ID

**GET** `/courses/{courseId}`

### 3. Get Course Lessons

**GET** `/courses/{courseId}/lessons`

**Response:**
```json
[
  {
    "id": 1,
    "title": "Variables and Data Types",
    "content": "Lesson content...",
    "orderIndex": 1,
    "contentType": "TEXT",
    "estimatedDuration": 30
  }
]
```

## Quiz Endpoints

### 1. Get Quiz by Lesson ID

**GET** `/quizzes/lesson/{lessonId}`

**Response:**
```json
{
  "id": 1,
  "title": "Variables Quiz",
  "description": "Test your understanding",
  "timeLimit": 15,
  "passingScore": 70.0,
  "isAdaptive": true,
  "questions": [
    {
      "id": 1,
      "questionText": "What is a variable?",
      "questionType": "MULTIPLE_CHOICE",
      "difficultyLevel": "EASY",
      "answers": [
        {
          "id": 1,
          "answerText": "A storage location",
          "isCorrect": true
        }
      ]
    }
  ]
}
```

### 2. Submit Quiz Attempt

**POST** `/quizzes/{quizId}/submit`

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": 1,
      "selectedAnswerId": 1,
      "answerText": "Optional text answer",
      "timeTaken": 30
    }
  ]
}
```

**Response:**
```json
{
  "attemptId": 1,
  "score": 85.0,
  "maxScore": 100.0,
  "passed": true,
  "feedback": "Great job! You scored 85%"
}
```

## User Management Endpoints

### 1. Get User Profile

**GET** `/users/{userId}`

**Response:**
```json
{
  "id": 3,
  "username": "student1",
  "email": "student1@example.com",
  "firstName": "Alice",
  "lastName": "Johnson",
  "role": "STUDENT",
  "learningStyle": "VISUAL",
  "createdAt": "2024-01-01T00:00:00",
  "isActive": true
}
```

### 2. Update Learning Style

**PATCH** `/users/{userId}/learning-style`

**Request Body:**
```json
{
  "learningStyle": "KINESTHETIC"
}
```

## Analytics Endpoints

### 1. Get Dashboard Analytics

**GET** `/analytics/dashboard/{studentId}`

**Response:**
```json
{
  "overallProgress": 65.5,
  "averageScore": 85.0,
  "timeSpentThisWeek": 240,
  "learningStreak": 7,
  "recentActivity": [
    {
      "lessonTitle": "Variables",
      "completedAt": "2024-01-15T10:00:00",
      "score": 90
    }
  ]
}
```

### 2. Get Performance Trends

**GET** `/analytics/performance/{studentId}?period=30d`

**Response:**
```json
{
  "period": "30d",
  "trends": [
    {
      "date": "2024-01-01",
      "averageScore": 75.0,
      "lessonsCompleted": 2,
      "timeSpent": 60
    }
  ]
}
```

## Error Responses

### Standard Error Format
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-15T10:00:00",
  "path": "/api/endpoint"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API calls are limited to:
- 100 requests per minute for regular endpoints
- 10 requests per minute for AI-powered endpoints (to manage OpenAI costs)

## WebSocket Endpoints

### Real-time Progress Updates

**WebSocket** `/ws/progress/{studentId}`

Receives real-time updates about learning progress and AI recommendations.

**Message Format:**
```json
{
  "type": "PROGRESS_UPDATE",
  "data": {
    "lessonId": 1,
    "completionPercentage": 75.0,
    "newRecommendation": "Consider reviewing loops..."
  }
}
```

## AI Integration Notes

1. **OpenAI API Key**: Required for AI-powered features
2. **Content Generation**: Cached for 24 hours to reduce API costs
3. **Personalization**: Based on learning style and performance history
4. **Fallback**: Default content provided if AI service is unavailable

## Testing

Use the provided Postman collection or test with curl:

```bash
# Get personalized explanation
curl -X GET "http://localhost:8080/api/adaptive/explanation/3?topic=loops" \
  -H "Authorization: Bearer <token>"

# Generate adaptive quiz
curl -X POST "http://localhost:8080/api/adaptive/quiz/generate/3?topic=functions&questionCount=3" \
  -H "Authorization: Bearer <token>"
```