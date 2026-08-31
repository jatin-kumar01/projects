# SkillBid Microservice Health Check Powershell Script
$services = @(
    @{ Name = 'Eureka Discovery Server'; Url = 'http://localhost:8761/actuator/health'; Port = 8761 },
    @{ Name = 'Spring Cloud Gateway   '; Url = 'http://localhost:8080/actuator/health'; Port = 8080 },
    @{ Name = 'Auth Microservice       '; Url = 'http://localhost:8081/actuator/health'; Port = 8081 },
    @{ Name = 'Profile Microservice    '; Url = 'http://localhost:8082/actuator/health'; Port = 8082 },
    @{ Name = 'Project Microservice    '; Url = 'http://localhost:8083/actuator/health'; Port = 8083 },
    @{ Name = 'Bidding Microservice    '; Url = 'http://localhost:8084/actuator/health'; Port = 8084 },
    @{ Name = 'Chat Microservice       '; Url = 'http://localhost:8085/actuator/health'; Port = 8085 },
    @{ Name = 'AI Microservice         '; Url = 'http://localhost:8086/actuator/health'; Port = 8086 },
    @{ Name = 'Admin Microservice      '; Url = 'http://localhost:8087/actuator/health'; Port = 8087 }
)

Write-Host '========================================================' -ForegroundColor Cyan
Write-Host '        SkillBid Microservice Health Check Audit        ' -ForegroundColor Cyan
Write-Host '========================================================' -ForegroundColor Cyan
Write-Host ''

foreach ($svc in $services) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    try {
        $res = Invoke-RestMethod -Uri $svc.Url -TimeoutSec 3 -ErrorAction Stop
        $sw.Stop()
        $statusStr = if ($res.status) { $res.status } else { 'UP' }
        Write-Host ('[UP]   ' + $svc.Name + ' (Port ' + $svc.Port + ') -> Status: ' + $statusStr + ' | Time: ' + $sw.ElapsedMilliseconds + ' ms') -ForegroundColor Green
    } catch {
        $sw.Stop()
        Write-Host ('[DOWN] ' + $svc.Name + ' (Port ' + $svc.Port + ') -> OFFLINE or UNREACHABLE (Time: ' + $sw.ElapsedMilliseconds + ' ms)') -ForegroundColor Red
    }
}

Write-Host ''
Write-Host '========================================================' -ForegroundColor Cyan
