# Database Schema - Adaptive Learning Platform

## Overview
The database schema is designed to support adaptive learning with AI-powered content generation and personalized learning paths.

## Core Tables

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    role ENUM('STUDENT', 'INSTRUCTOR', 'ADMIN') NOT NULL,
    learning_style ENUM('VISUAL', 'AUDITORY', 'KINESTHETIC', 'READING_WRITING'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);
```

### Courses Table
```sql
CREATE TABLE courses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    difficulty ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED'),
    estimated_duration INT, -- in minutes
    instructor_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (instructor_id) REFERENCES users(id)
);
```

### Lessons Table
```sql
CREATE TABLE lessons (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    order_index INT,
    content_type ENUM('TEXT', 'VIDEO', 'INTERACTIVE', 'QUIZ', 'ASSIGNMENT'),
    estimated_duration INT, -- in minutes
    course_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

### Quizzes Table
```sql
CREATE TABLE quizzes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    time_limit INT, -- in minutes
    passing_score DECIMAL(5,2),
    is_adaptive BOOLEAN DEFAULT FALSE,
    ai_generated BOOLEAN DEFAULT FALSE,
    lesson_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);
```

### Questions Table
```sql
CREATE TABLE questions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    question_text TEXT NOT NULL,
    question_type ENUM('MULTIPLE_CHOICE', 'TRUE_FALSE', 'SHORT_ANSWER', 'ESSAY', 'FILL_IN_BLANK'),
    difficulty_level ENUM('EASY', 'MEDIUM', 'HARD'),
    points INT DEFAULT 1,
    explanation TEXT,
    ai_generated BOOLEAN DEFAULT FALSE,
    quiz_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);
```

### Answers Table
```sql
CREATE TABLE answers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    answer_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    order_index INT,
    question_id BIGINT,
    FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

## Adaptive Learning Tables

### Student Progress Table
```sql
CREATE TABLE student_progress (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT,
    course_id BIGINT,
    lesson_id BIGINT,
    completion_percentage DECIMAL(5,2) DEFAULT 0.00,
    time_spent INT DEFAULT 0, -- in minutes
    last_accessed TIMESTAMP,
    status ENUM('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'MASTERED'),
    performance_score DECIMAL(5,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    FOREIGN KEY (lesson_id) REFERENCES lessons(id),
    UNIQUE KEY unique_student_lesson (student_id, lesson_id)
);
```

### Quiz Attempts Table
```sql
CREATE TABLE quiz_attempts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT,
    quiz_id BIGINT,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    score DECIMAL(5,2) DEFAULT 0.00,
    max_score DECIMAL(5,2),
    time_taken INT, -- in minutes
    is_completed BOOLEAN DEFAULT FALSE,
    attempt_number INT DEFAULT 1,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id)
);
```

### Student Answers Table
```sql
CREATE TABLE student_answers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    quiz_attempt_id BIGINT,
    question_id BIGINT,
    selected_answer_id BIGINT,
    answer_text TEXT,
    is_correct BOOLEAN DEFAULT FALSE,
    points_earned DECIMAL(5,2) DEFAULT 0.00,
    time_taken INT, -- in seconds
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (quiz_attempt_id) REFERENCES quiz_attempts(id),
    FOREIGN KEY (question_id) REFERENCES questions(id),
    FOREIGN KEY (selected_answer_id) REFERENCES answers(id)
);
```

## AI Enhancement Tables

### AI Content Generation Log
```sql
CREATE TABLE ai_content_log (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT,
    content_type ENUM('EXPLANATION', 'QUIZ', 'FEEDBACK', 'RECOMMENDATION'),
    prompt TEXT,
    generated_content TEXT,
    learning_style VARCHAR(50),
    difficulty_level VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id)
);
```

### Learning Analytics
```sql
CREATE TABLE learning_analytics (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT,
    metric_name VARCHAR(100),
    metric_value DECIMAL(10,2),
    metric_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id)
);
```

## Indexes for Performance

```sql
-- User indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);

-- Course indexes
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_courses_difficulty ON courses(difficulty);

-- Lesson indexes
CREATE INDEX idx_lessons_course ON lessons(course_id);
CREATE INDEX idx_lessons_order ON lessons(course_id, order_index);

-- Progress indexes
CREATE INDEX idx_progress_student ON student_progress(student_id);
CREATE INDEX idx_progress_course ON student_progress(course_id);
CREATE INDEX idx_progress_lesson ON student_progress(lesson_id);
CREATE INDEX idx_progress_status ON student_progress(status);

-- Quiz attempt indexes
CREATE INDEX idx_quiz_attempts_student ON quiz_attempts(student_id);
CREATE INDEX idx_quiz_attempts_quiz ON quiz_attempts(quiz_id);
CREATE INDEX idx_quiz_attempts_date ON quiz_attempts(start_time);

-- Analytics indexes
CREATE INDEX idx_analytics_student ON learning_analytics(student_id);
CREATE INDEX idx_analytics_date ON learning_analytics(metric_date);
```

## Key Relationships

1. **Users** can be students, instructors, or admins
2. **Courses** are created by instructors and contain multiple lessons
3. **Lessons** belong to courses and can have quizzes
4. **Student Progress** tracks individual learning journey
5. **Quiz Attempts** record assessment sessions
6. **AI Content Log** maintains history of generated content
7. **Learning Analytics** stores performance metrics

## Adaptive Learning Features

- **Learning Style Tracking**: Each user has a learning style preference
- **Performance Scoring**: Continuous assessment of student performance
- **Adaptive Content**: AI-generated content based on learning patterns
- **Progress Monitoring**: Real-time tracking of learning progress
- **Personalized Recommendations**: AI-driven learning path suggestions