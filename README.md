# Adaptive Learning Platform

## 🎯 Overview
An AI-powered adaptive learning platform that personalizes educational content based on student performance and learning styles using Gen AI for dynamic content generation.

## 🏗️ Architecture

### Backend (Spring Boot)
- **adaptive-learning-backend/**: Main Spring Boot application
- **Microservices Architecture**: Modular and scalable
- **H2 Database**: Development database (easily switchable)
- **Gen AI Integration**: Dynamic content generation

### Frontend (React.js)
- **adaptive-learning-frontend/**: React application
- **Orange Theme**: Eye-catching UI with animations
- **Responsive Design**: Mobile-first approach
- **Real-time Updates**: WebSocket integration

## 🚀 Key Features

### 🧠 Adaptive Learning Engine
- Performance-based content adaptation
- Learning style detection and personalization
- Progress tracking and analytics

### 🤖 Gen AI Integration
- Dynamic quiz generation
- Personalized explanations
- Intelligent feedback system
- Content recommendation engine

### 📊 Analytics Dashboard
- Real-time learning analytics
- Performance insights
- Learning path optimization

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot 3.x
- Spring Security
- Spring Data JPA
- H2 Database
- WebSocket
- OpenAI API Integration

### Frontend
- React 18
- TypeScript
- Material-UI with custom orange theme
- Framer Motion (animations)
- Chart.js (analytics)
- WebSocket client

## 📁 Project Structure

```
adaptive-learning-platform/
├── backend/
│   ├── src/main/java/com/adaptivelearning/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   └── ai/
│   └── src/main/resources/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   └── public/
└── docs/
```

## 🚀 Quick Start

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## 🔧 Configuration

### Environment Variables
```
OPENAI_API_KEY=your_openai_api_key
DATABASE_URL=jdbc:h2:mem:adaptivelearning
JWT_SECRET=your_jwt_secret
```

## 📈 Scalability Features

- Microservices architecture
- Caching with Redis
- Load balancing ready
- Database connection pooling
- Async processing for AI operations

## 🎨 UI Features

- Orange-themed modern design
- Interactive animations
- Responsive layout
- Dark/Light mode support
- Accessibility compliant