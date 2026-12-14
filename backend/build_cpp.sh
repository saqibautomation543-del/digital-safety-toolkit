#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo "Building Digital Safety Toolkit C++ Engines (Linux/POSIX)..."
g++ -std=c++17 -O2 modules/module1_recovery/cpp_engine/main.cpp modules/module1_recovery/cpp_engine/recovery_core.cpp -o modules/module1_recovery/cpp_engine/cybershield
g++ -std=c++17 -O2 modules/module2_link/cpp_engine/main.cpp modules/module2_link/cpp_engine/url_analyzer.cpp -o modules/module2_link/cpp_engine/url_analyzer
g++ -std=c++17 -O2 modules/module3_financial/cpp_engine/main.cpp modules/module3_financial/cpp_engine/scam_analyzer.cpp -o modules/module3_financial/cpp_engine/scam_analyzer
g++ -std=c++17 -O2 modules/module4_safety/main.cpp modules/module4_safety/assistance_engine.cpp -o modules/module4_safety/assistance_engine
echo "All 4 C++ engines built successfully."
