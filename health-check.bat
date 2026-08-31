@echo off
TITLE SkillBid Health Check
COLOR 0B

powershell -ExecutionPolicy Bypass -File "%~dp0health-check.ps1"
