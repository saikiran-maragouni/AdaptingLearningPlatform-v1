# Deployment Guide - Adaptive Learning Platform

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6+
- Git

### Environment Setup
1. **Clone the repository**
```bash
git clone <repository-url>
cd adaptive-learning-platform
```

2. **Set environment variables**
```bash
# Windows
set OPENAI_API_KEY=your_openai_api_key_here

# Linux/Mac
export OPENAI_API_KEY=your_openai_api_key_here
```

3. **Run the startup script**
```bash
# Windows
start-platform.bat

# Linux/Mac
chmod +x start-platform.sh
./start-platform.sh
```

## 🔧 Manual Setup

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies and run**
```bash
mvn clean install
mvn spring-boot:run
```

3. **Verify backend is running**
- API: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console
- Health Check: http://localhost:8080/actuator/health

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

4. **Verify frontend is running**
- Application: http://localhost:3000

## 🐳 Docker Deployment

### Using Docker Compose

1. **Create docker-compose.yml**
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - SPRING_PROFILES_ACTIVE=docker
    depends_on:
      - database

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  database:
    image: postgres:15
    environment:
      - POSTGRES_DB=adaptivelearning
      - POSTGRES_USER=admin
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

2. **Run with Docker Compose**
```bash
docker-compose up -d
```

### Individual Docker Containers

**Backend Dockerfile:**
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/adaptive-learning-platform-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## ☁️ Cloud Deployment

### AWS Deployment

#### Using AWS Elastic Beanstalk

1. **Prepare application**
```bash
# Backend
cd backend
mvn clean package
```

2. **Create Elastic Beanstalk application**
```bash
eb init adaptive-learning-platform
eb create production
eb deploy
```

3. **Configure environment variables**
```bash
eb setenv OPENAI_API_KEY=your_key_here
eb setenv SPRING_PROFILES_ACTIVE=production
```

#### Using AWS ECS (Fargate)

1. **Build and push Docker images**
```bash
# Build images
docker build -t adaptive-learning-backend ./backend
docker build -t adaptive-learning-frontend ./frontend

# Tag for ECR
docker tag adaptive-learning-backend:latest 123456789.dkr.ecr.region.amazonaws.com/adaptive-learning-backend:latest
docker tag adaptive-learning-frontend:latest 123456789.dkr.region.amazonaws.com/adaptive-learning-frontend:latest

# Push to ECR
docker push 123456789.dkr.ecr.region.amazonaws.com/adaptive-learning-backend:latest
docker push 123456789.dkr.ecr.region.amazonaws.com/adaptive-learning-frontend:latest
```

2. **Create ECS task definition**
```json
{
  "family": "adaptive-learning-platform",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "containerDefinitions": [
    {
      "name": "backend",
      "image": "123456789.dkr.ecr.region.amazonaws.com/adaptive-learning-backend:latest",
      "portMappings": [
        {
          "containerPort": 8080,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "OPENAI_API_KEY",
          "value": "your_key_here"
        }
      ]
    }
  ]
}
```

### Google Cloud Platform

#### Using Google App Engine

1. **Create app.yaml**
```yaml
runtime: java17
service: backend

env_variables:
  OPENAI_API_KEY: "your_key_here"
  SPRING_PROFILES_ACTIVE: "production"

automatic_scaling:
  min_instances: 1
  max_instances: 10
```

2. **Deploy**
```bash
gcloud app deploy
```

### Microsoft Azure

#### Using Azure App Service

1. **Create resource group**
```bash
az group create --name adaptive-learning-rg --location eastus
```

2. **Create App Service plan**
```bash
az appservice plan create --name adaptive-learning-plan --resource-group adaptive-learning-rg --sku B1 --is-linux
```

3. **Create web app**
```bash
az webapp create --resource-group adaptive-learning-rg --plan adaptive-learning-plan --name adaptive-learning-backend --runtime "JAVA|17-java17"
```

4. **Deploy application**
```bash
az webapp deployment source config-zip --resource-group adaptive-learning-rg --name adaptive-learning-backend --src target/adaptive-learning-platform-1.0.0.jar
```

## 🔒 Production Configuration

### Security Hardening

1. **Update application.yml for production**
```yaml
server:
  port: 8080
  ssl:
    enabled: true
    key-store: classpath:keystore.p12
    key-store-password: ${SSL_KEYSTORE_PASSWORD}
    key-store-type: PKCS12

spring:
  datasource:
    url: ${DATABASE_URL}
    username: ${DATABASE_USERNAME}
    password: ${DATABASE_PASSWORD}
  
  security:
    jwt:
      secret: ${JWT_SECRET}
      expiration: 3600000 # 1 hour

openai:
  api:
    key: ${OPENAI_API_KEY}

logging:
  level:
    com.adaptivelearning: INFO
    org.springframework.security: WARN
```

2. **Environment Variables**
```bash
# Required Production Variables
DATABASE_URL=jdbc:postgresql://localhost:5432/adaptivelearning
DATABASE_USERNAME=admin
DATABASE_PASSWORD=secure_password
JWT_SECRET=your_very_secure_jwt_secret_key_here
OPENAI_API_KEY=your_openai_api_key
SSL_KEYSTORE_PASSWORD=keystore_password
```

### Database Migration

1. **PostgreSQL Setup**
```sql
CREATE DATABASE adaptivelearning;
CREATE USER admin WITH ENCRYPTED PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE adaptivelearning TO admin;
```

2. **Update application-production.yml**
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/adaptivelearning
    username: admin
    password: ${DATABASE_PASSWORD}
    driver-class-name: org.postgresql.Driver
  
  jpa:
    database-platform: org.hibernate.dialect.PostgreSQLDialect
    hibernate:
      ddl-auto: validate
    show-sql: false
```

## 📊 Monitoring & Logging

### Application Monitoring

1. **Add monitoring dependencies**
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```

2. **Configure monitoring endpoints**
```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      show-details: always
  metrics:
    export:
      prometheus:
        enabled: true
```

### Logging Configuration

1. **Logback configuration (logback-spring.xml)**
```xml
<configuration>
    <springProfile name="production">
        <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
            <file>logs/adaptive-learning.log</file>
            <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
                <fileNamePattern>logs/adaptive-learning.%d{yyyy-MM-dd}.log</fileNamePattern>
                <maxHistory>30</maxHistory>
            </rollingPolicy>
            <encoder>
                <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n</pattern>
            </encoder>
        </appender>
        <root level="INFO">
            <appender-ref ref="FILE" />
        </root>
    </springProfile>
</configuration>
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

```yaml
name: Deploy Adaptive Learning Platform

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    - name: Run backend tests
      run: |
        cd backend
        mvn test
    - name: Run frontend tests
      run: |
        cd frontend
        npm ci
        npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Deploy to production
      run: |
        # Add your deployment commands here
        echo "Deploying to production..."
```

## 🚨 Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check Java version: `java -version`
   - Verify port 8080 is available: `netstat -an | grep 8080`
   - Check application logs: `tail -f logs/adaptive-learning.log`

2. **Frontend build fails**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version: `node --version`

3. **Database connection issues**
   - Verify database is running
   - Check connection string and credentials
   - Test connection: `telnet localhost 5432`

4. **AI features not working**
   - Verify OpenAI API key is set
   - Check API key permissions and billing
   - Monitor API rate limits

### Performance Optimization

1. **Backend optimization**
   - Enable JVM tuning: `-Xmx2g -Xms1g`
   - Configure connection pooling
   - Enable caching with Redis

2. **Frontend optimization**
   - Enable gzip compression
   - Implement code splitting
   - Use CDN for static assets

3. **Database optimization**
   - Add appropriate indexes
   - Configure connection pooling
   - Monitor query performance

## 📞 Support

For deployment issues or questions:
- Check the troubleshooting section above
- Review application logs
- Contact the development team
- Create an issue in the project repository