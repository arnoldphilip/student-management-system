@echo off
echo Setting up Student Management System...

:: Check if XAMPP is running
tasklist /FI "IMAGENAME eq httpd.exe" 2>NUL | find /I /N "httpd.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo Starting Apache...
    start "" "C:\xampp\apache\bin\httpd.exe"
    timeout /t 5
)

tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo Starting MySQL...
    start "" "C:\xampp\mysql\bin\mysqld.exe"
    timeout /t 5
)

:: Run the deployment script
echo Running deployment...
call deploy.bat

:: Initialize the database
echo Initializing database...
start "" "http://localhost/student-management/api/setup.php"

echo Setup complete!
echo Please access the application at:
echo http://localhost/student-management/
pause
