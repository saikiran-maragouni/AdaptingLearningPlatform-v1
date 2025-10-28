# Contributing to AI Adaptive Learning Platform

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/ai-adaptive-learning-platform.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`

## Development Setup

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

## Environment Variables
Copy `.env.example` to `.env` and configure:
- `AI_API_KEY`: Your OpenAI/Gemini API key
- `JWT_SECRET`: Your JWT secret key
- `DB_PASSWORD`: Database password

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update the README.md if needed
5. Submit pull request with clear description

## Code Style

- Follow existing code formatting
- Use meaningful variable names
- Add comments for complex logic
- Follow REST API conventions