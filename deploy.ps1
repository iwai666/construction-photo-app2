# Construction Photo App - GitHub Pages Deploy Script
# UTF-8 Encoding

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Construction Photo App - GitHub Pages Deploy" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
$gitInstalled = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitInstalled) {
    Write-Host "Error: Git is not installed." -ForegroundColor Red
    Write-Host "Please install Git from https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

Write-Host "Git found" -ForegroundColor Green
Write-Host ""

# Get GitHub username
Write-Host "Enter your GitHub username:" -ForegroundColor Yellow
$githubUsername = Read-Host

if ([string]::IsNullOrWhiteSpace($githubUsername)) {
    Write-Host "Error: Username is required." -ForegroundColor Red
    exit 1
}

# Get repository name
Write-Host ""
Write-Host "Enter repository name (e.g., construction-photo-app):" -ForegroundColor Yellow
$repoName = Read-Host

if ([string]::IsNullOrWhiteSpace($repoName)) {
    Write-Host "Error: Repository name is required." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting deployment..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check current directory
$currentDir = Get-Location
Write-Host "Current directory: $currentDir" -ForegroundColor Gray

# Check if .git exists
if (Test-Path ".git") {
    Write-Host ""
    Write-Host "Existing Git repository found." -ForegroundColor Yellow
    Write-Host "Remove and create new? (Y/N)" -ForegroundColor Yellow
    $confirm = Read-Host
    
    if ($confirm -eq "Y" -or $confirm -eq "y") {
        Remove-Item -Recurse -Force .git
        Write-Host "Removed existing repository" -ForegroundColor Green
    } else {
        Write-Host "Deployment cancelled." -ForegroundColor Yellow
        exit 0
    }
}

# Initialize Git repository
Write-Host ""
Write-Host "Step 1: Initializing Git repository..." -ForegroundColor Cyan
git init
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to initialize Git repository." -ForegroundColor Red
    exit 1
}
Write-Host "Git repository initialized" -ForegroundColor Green

# Add all files
Write-Host ""
Write-Host "Step 2: Adding files..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to add files." -ForegroundColor Red
    exit 1
}
Write-Host "Files added" -ForegroundColor Green

# Commit
Write-Host ""
Write-Host "Step 3: Committing..." -ForegroundColor Cyan
git commit -m "Initial commit: Construction Photo App"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to commit." -ForegroundColor Red
    exit 1
}
Write-Host "Committed" -ForegroundColor Green

# Add remote repository
Write-Host ""
Write-Host "Step 4: Connecting to GitHub repository..." -ForegroundColor Cyan
$remoteUrl = "https://github.com/$githubUsername/$repoName.git"
git remote add origin $remoteUrl
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to add remote repository." -ForegroundColor Red
    exit 1
}
Write-Host "Connected to GitHub repository" -ForegroundColor Green

# Change to main branch
Write-Host ""
Write-Host "Step 5: Changing to main branch..." -ForegroundColor Cyan
git branch -M main
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to change branch." -ForegroundColor Red
    exit 1
}
Write-Host "Changed to main branch" -ForegroundColor Green

# Push
Write-Host ""
Write-Host "Step 6: Pushing to GitHub..." -ForegroundColor Cyan
Write-Host ""
Write-Host "Note: GitHub authentication required." -ForegroundColor Yellow
Write-Host "Enter your username and password (or personal access token)." -ForegroundColor Yellow
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Error: Push failed." -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible causes:" -ForegroundColor Yellow
    Write-Host "1. Repository not created on GitHub" -ForegroundColor Yellow
    Write-Host "2. Incorrect credentials" -ForegroundColor Yellow
    Write-Host "3. Wrong repository name" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Solutions:" -ForegroundColor Yellow
    Write-Host "1. Verify https://github.com/$githubUsername/$repoName exists" -ForegroundColor Yellow
    Write-Host "2. Use personal access token (Settings -> Developer settings -> Personal access tokens)" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Deployment completed!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to https://github.com/$githubUsername/$repoName" -ForegroundColor White
Write-Host "2. Open Settings -> Pages" -ForegroundColor White
Write-Host "3. Select 'main' branch as Source and Save" -ForegroundColor White
Write-Host ""
Write-Host "Your app will be available at:" -ForegroundColor Cyan
Write-Host "https://$githubUsername.github.io/$repoName/" -ForegroundColor Green
Write-Host ""
Write-Host "Open in browser? (Y/N)" -ForegroundColor Yellow
$openBrowser = Read-Host

if ($openBrowser -eq "Y" -or $openBrowser -eq "y") {
    Start-Process "https://github.com/$githubUsername/$repoName/settings/pages"
    Write-Host "Opened GitHub Pages settings in browser" -ForegroundColor Green
}

Write-Host ""
Write-Host "Deploy script finished." -ForegroundColor Cyan
