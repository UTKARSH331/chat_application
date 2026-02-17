@echo off
git init
if %errorlevel% neq 0 (
    echo Failed to initialize git.
    pause
    exit /b %errorlevel%
)
git add .
git commit -m "Initial commit"
if %errorlevel% neq 0 (
    echo Failed to commit.
    pause
    exit /b %errorlevel%
)
echo Git repository initialized and files committed successfully.
pause
