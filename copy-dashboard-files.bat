@echo off
setlocal enabledelayedexpansion

rem Run this script from inside your learning-platform project root
rem (the folder that contains "backend" and "frontend").

set FOUND=

for %%D in ("%USERPROFILE%\Downloads" "%USERPROFILE%\Desktop" "%CD%") do (
    if exist "%%~D\dashboard-module" (
        set FOUND=%%~D\dashboard-module
    )
)

if not defined FOUND (
    for %%D in ("%USERPROFILE%\Downloads" "%USERPROFILE%\Desktop" "%CD%") do (
        if exist "%%~D\dashboard-module.zip" (
            echo Found zip at %%~D\dashboard-module.zip, extracting...
            powershell -Command "Expand-Archive -Force '%%~D\dashboard-module.zip' '%%~D\dashboard-module'"
            set FOUND=%%~D\dashboard-module
        )
    )
)

if not defined FOUND (
    echo Could not find dashboard-module.zip or an extracted dashboard-module folder
    echo in Downloads, Desktop, or the current folder.
    echo Move the zip to one of those locations and run this again, or open this
    echo .bat file in Notepad and set FOUND manually to the right path.
    pause
    exit /b 1
)

echo Using source folder: !FOUND!

if not exist "backend\controllers" (
    echo This does not look like your project root - backend\controllers not found.
    echo Move this script into your learning-platform folder and run it from there.
    pause
    exit /b 1
)

xcopy /Y "!FOUND!\backend\controllers\dashboardController.js" "backend\controllers\"
xcopy /Y "!FOUND!\backend\routes\dashboardRoutes.js" "backend\routes\"
xcopy /Y "!FOUND!\frontend\src\api\dashboardApi.js" "frontend\src\api\"
xcopy /Y "!FOUND!\frontend\src\layout\Maincontent.jsx" "frontend\src\layout\"
xcopy /Y "!FOUND!\frontend\src\layout\InstructorSidebar.jsx" "frontend\src\layout\"
xcopy /Y "!FOUND!\frontend\src\layout\InstructorMainContent.jsx" "frontend\src\layout\"
xcopy /Y "!FOUND!\frontend\src\layout\InstructorDashboardLayout.jsx" "frontend\src\layout\"

if not exist "frontend\src\pages\InstructorDashboard" mkdir "frontend\src\pages\InstructorDashboard"
xcopy /Y "!FOUND!\frontend\src\pages\InstructorDashboard\InstructorDashboard.jsx" "frontend\src\pages\InstructorDashboard\"

xcopy /Y "!FOUND!\frontend\src\App.jsx" "frontend\src\"

echo.
echo Done! All dashboard files copied into your project.
echo You can now delete the old placeholder folder: frontend\src\pages\AdminDashboard
pause
