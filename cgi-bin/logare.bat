@echo off
echo Content-Type: text/html
echo.
echo ^<html^>^<body^>^<h1^>Logare reusita!^</h1^>^</body^>^</html^>

:: Citim datele trimise (POST)
set /p date=
echo %date% >> vizitatori.txt
:: Curățăm textul: eliminăm "utilizator=" din string
set nume=%request_body:utilizator=%
set nume=%nume:==%

:: SALVARE: Scriem numele în fișierul vizitatori.txt
echo %nume% >> vizitatori.txt

:: Răspunsul vizual pentru utilizator
echo ^<html^>^<body style="font-family:sans-serif; text-align:center; padding-top:50px;"^>
echo   ^<h1^>Salut, %nume%!^</h1^>
echo   ^<p^>Numele tau a fost salvat pe server folosind un script Batch (CGI).^</p^>
echo   ^<a href="../index.html"^>Inapoi la pagina principala^</a^>
echo ^</body^>^</html^>