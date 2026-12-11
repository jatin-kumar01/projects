
# ==========================================
# SKILLBID - MICROSERVICES STARTUP SCRIPT
# ==========================================

$BackendRoot = "J:\SkellbidPrejct2\backend"

function Start-SkillBidService {
    param(
        [string]$ServiceName,
        [string]$ServicePath
    )

    $FullPath = Join-Path $BackendRoot $ServicePath

    if (-not (Test-Path $FullPath)) {
        Write-Host "ERROR: $ServiceName folder not found!" -ForegroundColor Red
        return
    }

    Write-Host "Starting $ServiceName..." -ForegroundColor Cyan

    $Command = "`$Host.UI.RawUI.WindowTitle = '$ServiceName'; Set-Location '$FullPath'; .\mvnw.cmd spring-boot:run"

    Start-Process powershell.exe -ArgumentList @(
        "-NoExit",
        "-Command",
        $Command
    )
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Magenta
Write-Host "       SKILLBID MICROSERVICES          " -ForegroundColor Magenta
Write-Host "======================================" -ForegroundColor Magenta

# 1. Eureka Server
Start-SkillBidService `
    -ServiceName "EUREKA SERVER - 8761" `
    -ServicePath "eureka\eureka-server"

Write-Host "Waiting for Eureka Server..." -ForegroundColor Yellow
Start-Sleep -Seconds 12

# 2. Authentication Service
Start-SkillBidService `
    -ServiceName "AUTH SERVICE - 8081" `
    -ServicePath "auth-service"

# 3. Project Service
Start-SkillBidService `
    -ServiceName "PROJECT SERVICE - 8082" `
    -ServicePath "project-service"

# 4. Proposal Service
Start-SkillBidService `
    -ServiceName "PROPOSAL SERVICE - 8083" `
    -ServicePath "proposal-service"

# 5. Chat Service
Start-SkillBidService `
    -ServiceName "CHAT SERVICE - 8084" `
    -ServicePath "chat-service"

# 6. Contract Service
Start-SkillBidService `
    -ServiceName "CONTRACT SERVICE - 8085" `
    -ServicePath "contract-service"

# 7. Review Service
Start-SkillBidService `
    -ServiceName "REVIEW SERVICE - 8086" `
    -ServicePath "review-service"

Write-Host "Waiting for microservices..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

# 8. API Gateway
Start-SkillBidService `
    -ServiceName "API GATEWAY - 8080" `
    -ServicePath "api-gateway"

Write-Host ""
Write-Host "ALL SKILLBID SERVICES LAUNCH REQUESTED" -ForegroundColor Green
cd