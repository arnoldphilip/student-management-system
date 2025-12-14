@echo off
echo Deploying Student Management System...

:: Check if XAMPP is installed
if not exist "C:\xampp" (
    echo XAMPP is not installed at C:\xampp
    pause
    exit /b 1
)

:: Create backup of existing files
if exist "C:\xampp\htdocs\student-management" (
    echo Creating backup...
    xcopy /E /I /Y "C:\xampp\htdocs\student-management" "C:\xampp\htdocs\student-management-backup"
)

:: Copy files to XAMPP htdocs
echo Copying files...
xcopy /E /I /Y "student-management" "C:\xampp\htdocs\student-management"

:: Set proper permissions
echo Setting permissions...
icacls "C:\xampp\htdocs\student-management" /grant Everyone:(OI)(CI)F

echo Deployment complete!
echo Please start XAMPP and access the application at:
echo http://localhost/student-management/
pause 