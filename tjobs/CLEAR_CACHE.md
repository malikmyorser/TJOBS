# Очистка кеша Symfony

Если вы видите стандартную страницу приветствия Symfony вместо нашего приложения, выполните:

## Windows PowerShell:

```powershell
cd E:\TJOBS\tjobs
C:\laragon\bin\php\php-8.3.28-Win32-vs16-x64\php.exe bin/console cache:clear
```

## Или вручную удалите папку:

```powershell
Remove-Item -Recurse -Force var/cache/*
```

## После очистки кеша:

1. Перезапустите Symfony сервер
2. Обновите страницу в браузере (Ctrl+F5)

