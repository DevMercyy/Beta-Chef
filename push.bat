@echo off
set GIT="C:\Program Files\Git\bin\git.exe"

echo === Beta Chef Git Push ===

%GIT% init
%GIT% config user.email "deploy@betachef.app"
%GIT% config user.name "Beta Chef"
%GIT% add .
%GIT% commit -m "Initial commit: Beta Chef - AI-powered Nigerian meal planner"
%GIT% branch -M main
%GIT% remote add origin https://github.com/DevMercyy/Beta-Chef.git
%GIT% push -u origin main

echo === Done! Check github.com/DevMercyy/Beta-Chef ===
pause
