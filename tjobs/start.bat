@echo off
echo ========================================
echo   TJOBS - Запуск приложения
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] Запуск Symfony сервера...
start "Symfony Server" cmd /k "C:\laragon\bin\php\php-8.3.28-Win32-vs16-x64\php.exe -S localhost:8000 -t public"

timeout /t 2 /nobreak >nul

echo [2/2] Запуск Webpack Encore...
echo.
echo Приложение будет доступно по адресу: http://localhost:8000
echo.
echo Для остановки нажмите Ctrl+C
echo.

npm run watch

