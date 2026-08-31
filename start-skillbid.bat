@echo off
TITLE SkillBid Platform Launcher
COLOR 0A

echo ========================================================
echo        SkillBid Enterprise SaaS Platform Launcher
echo ========================================================
echo.

echo [1/10] Starting Eureka Discovery Server (Port 8761)...
start "SkillBid Discovery Server" cmd /k "cd backend\skillbid-discovery && ..\mvnw.cmd spring-boot:run"

echo Waiting for Eureka Discovery Server to start on port 8761...
:WAIT_EUREKA
timeout /t 3 /nobreak >nul
powershell -Command "try { $res = Invoke-RestMethod -Uri 'http://localhost:8761/actuator/health' -TimeoutSec 2; if ($res.status -eq 'UP') { exit 0 } else { exit 1 } } catch { exit 1 }"
if %ERRORLEVEL% NEQ 0 (
    echo Eureka Server is starting... please wait...
    goto WAIT_EUREKA
)
echo [SUCCESS] Eureka Discovery Server is UP and Running!
echo.

echo [2/10] Starting Auth Microservice (Port 8081)...
start "SkillBid Auth Service" cmd /k "cd backend\skillbid-auth-service && ..\mvnw.cmd spring-boot:run"

echo [3/10] Starting Profile Microservice (Port 8082)...
start "SkillBid Profile Service" cmd /k "cd backend\skillbid-profile-service && ..\mvnw.cmd spring-boot:run"

echo [4/10] Starting Project Microservice (Port 8083)...
start "SkillBid Project Service" cmd /k "cd backend\skillbid-project-service && ..\mvnw.cmd spring-boot:run"

echo [5/10] Starting Bidding Microservice (Port 8084)...
start "SkillBid Bidding Service" cmd /k "cd backend\skillbid-bidding-service && ..\mvnw.cmd spring-boot:run"

echo [6/10] Starting Chat Microservice (Port 8085)...
start "SkillBid Chat Service" cmd /k "cd backend\skillbid-chat-service && ..\mvnw.cmd spring-boot:run"

echo [7/10] Starting AI Microservice (Port 8086)...
start "SkillBid AI Service" cmd /k "cd backend\skillbid-ai-service && ..\mvnw.cmd spring-boot:run"

echo [8/10] Starting Admin Microservice (Port 8087)...
start "SkillBid Admin Service" cmd /k "cd backend\skillbid-admin-service && ..\mvnw.cmd spring-boot:run"

echo Waiting 15 seconds for microservices to register with Eureka...
timeout /t 15 /nobreak

echo [9/10] Starting Spring Cloud Gateway (Port 8080)...
start "SkillBid Spring Cloud Gateway" cmd /k "cd backend\skillbid-gateway && ..\mvnw.cmd spring-boot:run"

echo [10/10] Starting React Frontend Application (Port 5173)...
start "SkillBid React Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo   SkillBid Platform Startup Initiated Successfully!
echo   - Discovery Dashboard: http://localhost:8761
echo   - API Gateway Edge:    http://localhost:8080
echo   - Web Application UI:  http://localhost:5173
echo ========================================================
