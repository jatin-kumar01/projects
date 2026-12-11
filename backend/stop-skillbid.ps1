Write-Host "Stopping all Java and Node processes..." -ForegroundColor Red
Get-Process -Name "java", "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "All services stopped." -ForegroundColor Green
