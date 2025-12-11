@echo off
REM Setup script for Selenium tests (Windows)

echo Setting up Selenium test environment...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed. Please install Python 3 first.
    exit /b 1
)

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing test dependencies...
pip install -r requirements.txt

echo Setup complete! To run tests:
echo   venv\Scripts\activate
echo   pytest tests\test_quote_flow.py -v -s

pause

