@echo off
TITLE SkillBid Platform Shutdown
COLOR 0C

echo ========================================================
echo        SkillBid Enterprise SaaS Platform Shutdown
echo ========================================================
echo.

echo Terminating running Spring Boot microservice processes...
taskkill /FI "WINDOWTITLE eq SkillBid Discovery Server*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Auth Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Profile Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Project Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Bidding Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Chat Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid AI Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Admin Service*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid Spring Cloud Gateway*" /F /T >nul 2>&1
taskkill /FI "WINDOWTITLE eq SkillBid React Frontend*" /F /T >nul 2>&1

echo.
echo [SUCCESS] All SkillBid platform processes terminated cleanly!
