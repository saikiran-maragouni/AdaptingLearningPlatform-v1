@echo off
echo ========================================
echo   Adaptive Learning Platform Startup
echo ========================================
echo.

echo Starting Backend (Spring Boot)...
cd backend
start "Backend Server" cmd /k "mvn spring-boot:run"
echo Backend starting on http://localhost:8080
echo.

echo Waiting for backend to initialize...
timeout /t 10 /nobreak > nul

echo Starting Frontend (React)...
cd ..\frontend
start "Frontend Server" cmd /k "npm start"
echo Frontend starting on http://localhost:3000
echo.

echo ========================================
echo   Platform Started Successfully!
echo ========================================
echo.
echo Backend API: http://localhost:8080
echo Frontend UI: http://localhost:3000
echo H2 Console: http://localhost:8080/h2-console
echo.
echo Default Login Credentials:
echo Username: student1
echo Password: password
echo.
echo Press any key to open the application...
pause > nul

start http://localhost:3000

echo.
echo Platform is running! Press any key to exit...
pause > nul