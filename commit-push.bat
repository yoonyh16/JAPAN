@echo off
chcp 65001 >nul
cd /d "%~dp0"
git add -A
git status
git commit -m "Resend 연락하기 적용: api/contact, package.json, app.js, RESEND_SETUP.md"
git push origin main
if errorlevel 1 git push origin master
pause
