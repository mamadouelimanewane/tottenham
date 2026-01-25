@echo off
echo Deploiement sur Vercel...
echo Assurez-vous d'etre connecte avec 'vercel login' avant.
call npx vercel --prod
pause
