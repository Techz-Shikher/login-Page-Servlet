# Automated Deployment Script for Login Application
# Run with: powershell -ExecutionPolicy Bypass -File deploy.ps1 -TomcatPath "C:\Program Files\Apache Software Foundation\Tomcat 9.0"

param(
    [string]$TomcatPath = "C:\apache-tomcat-9.0.x",
    [string]$ProjectPath = "C:\Users\Shikhar\login"
)

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Login Application Deployment" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check Java installation
Write-Host "Checking Java installation..." -ForegroundColor Yellow
$javaExists = $null -ne (Get-Command javac -ErrorAction SilentlyContinue)
if ($javaExists) {
    Write-Host "✓ Java found" -ForegroundColor Green
}
else {
    Write-Host "✗ Java not found. Please install Java JDK 8 or higher" -ForegroundColor Red
    exit 1
}

# Check if Tomcat path exists
Write-Host "Checking Tomcat installation..." -ForegroundColor Yellow
if ((Test-Path $TomcatPath) -eq $false) {
    Write-Host "✗ Tomcat not found at: $TomcatPath" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Tomcat found at: $TomcatPath" -ForegroundColor Green

# Check if project exists
Write-Host "Checking project structure..." -ForegroundColor Yellow
if ((Test-Path "$ProjectPath\src\com\login\servlet") -eq $false) {
    Write-Host "✗ Project structure not found at: $ProjectPath" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Project found" -ForegroundColor Green

# Create classes directory
Write-Host ""
Write-Host "Creating WEB-INF classes directory..." -ForegroundColor Yellow
$classesDir = "$ProjectPath\WebContent\WEB-INF\classes"
if ((Test-Path $classesDir) -eq $false) {
    New-Item -ItemType Directory -Path $classesDir -Force | Out-Null
    Write-Host "✓ Created: $classesDir" -ForegroundColor Green
}
else {
    Write-Host "✓ Already exists: $classesDir" -ForegroundColor Green
}

# Compile servlet
Write-Host ""
Write-Host "Compiling servlet..." -ForegroundColor Yellow
$servletFile = "$ProjectPath\src\com\login\servlet\LoginServlet.java"
javac -d $classesDir $servletFile 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Servlet compiled successfully" -ForegroundColor Green
}
else {
    Write-Host "✗ Compilation failed" -ForegroundColor Red
    exit 1
}

# Deploy to Tomcat
Write-Host ""
Write-Host "Deploying to Tomcat..." -ForegroundColor Yellow
$webappsPath = "$TomcatPath\webapps\login"
$webcontentPath = "$ProjectPath\WebContent"

# Remove old deployment if exists
if (Test-Path $webappsPath) {
    Write-Host "Removing old deployment..." -ForegroundColor Yellow
    Remove-Item -Path $webappsPath -Recurse -Force
}

# Copy new deployment
Copy-Item -Path "$webcontentPath\*" -Destination $webappsPath -Recurse -Force
Write-Host "✓ Deployed to: $webappsPath" -ForegroundColor Green

# Summary
Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Deployment Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Start Tomcat:" -ForegroundColor Cyan
Write-Host "   cd 'C:\Program Files\Apache Software Foundation\Tomcat 9.0\bin'" -ForegroundColor Gray
Write-Host "   .\catalina.bat start" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Access the application:" -ForegroundColor Cyan
Write-Host "   http://localhost:8080/login/" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Demo credentials:" -ForegroundColor Cyan
Write-Host "   Username: admin, Password: admin123" -ForegroundColor Gray
Write-Host "   Username: user, Password: user123" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open browser console F12 to see detailed logs" -ForegroundColor Cyan
