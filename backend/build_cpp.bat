@echo off
setlocal
cd /d "%~dp0"

echo Building Digital Safety Toolkit C++ Engines (Windows -static)...
g++ -std=c++17 -O2 -static modules\module1_recovery\cpp_engine\main.cpp modules\module1_recovery\cpp_engine\recovery_core.cpp -o modules\module1_recovery\cpp_engine\cybershield.exe
if errorlevel 1 exit /b 1

g++ -std=c++17 -O2 -static modules\module2_link\cpp_engine\main.cpp modules\module2_link\cpp_engine\url_analyzer.cpp -o modules\module2_link\cpp_engine\url_analyzer.exe
if errorlevel 1 exit /b 1

g++ -std=c++17 -O2 -static modules\module3_financial\cpp_engine\main.cpp modules\module3_financial\cpp_engine\scam_analyzer.cpp -o modules\module3_financial\cpp_engine\scam_analyzer.exe
if errorlevel 1 exit /b 1

g++ -std=c++17 -O2 -static modules\module4_safety\main.cpp modules\module4_safety\assistance_engine.cpp -o modules\module4_safety\assistance_engine.exe
if errorlevel 1 exit /b 1

echo All 4 C++ engines built successfully.
