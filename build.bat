@echo off
echo Compiling Student Management System...

:: Create output directory if it doesn't exist
if not exist "bin" mkdir bin

:: Compile all Java files
javac -d bin -cp ".;lib/mysql-connector-java-8.0.33.jar" src/com/student/model/*.java src/com/student/util/*.java src/com/student/repository/*.java src/com/student/service/*.java src/com/student/*.java

:: Check if compilation was successful
if %ERRORLEVEL% NEQ 0 (
    echo Compilation failed!
    exit /b %ERRORLEVEL%
)

echo Compilation successful!
echo.
echo Running Student Management System...
echo.

:: Run the application
java -cp "bin;lib/mysql-connector-java-8.0.33.jar" com.student.StudentManagementSystem 