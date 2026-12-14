@echo off
setlocal enabledelayedexpansion

:: Pega a data e hora de forma independente da região (pelo comando wmic)
for /f "tokens=2 delims==" %%I in ('wmic os get localdatetime /value') do set datetime=%%I

:: Formato: AAAAMMDD_HHMMSS
set TIMESTAMP=%datetime:~0,4%%datetime:~4,2%%datetime:~6,2%_%datetime:~8,2%%datetime:~10,2%%datetime:~12,2%
set FILENAME=screenshot_%TIMESTAMP%.png

echo Capturando tela no celular...
adb shell screencap -p /sdcard/temp_screen.png

echo Transferindo para o PC como: %FILENAME%
adb pull /sdcard/temp_screen.png %FILENAME%

echo Limpando arquivo temporario no Android...
adb shell rm /sdcard/temp_screen.png

echo.
echo Concluido! O print esta na pasta atual.
pause