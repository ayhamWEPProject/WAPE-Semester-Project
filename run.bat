@echo off
cd /d "%~dp0server"
if not exist node_modules call npm install
start "server" cmd /k npm start

cd /d "%~dp0client"
if not exist node_modules call npm install
start "client" cmd /k npm run dev

timeout /t 6 >nul
start http://localhost:5173
