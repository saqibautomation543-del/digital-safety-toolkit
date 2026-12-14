/*
    Digital Safety Toolkit and Assitant
    Product: CyberShield AI
    Module 2: Link & Website Scam Analyzer

    Main C++ execution file.
*/

#include <iostream>
#include <string>
#include "url_analyzer.h"

using namespace std;

int main(int argc, char* argv[]) {

    // Check whether a URL was provided
    if (argc < 2) {
        cerr << "Error: Website URL is required." << endl;
        return 1;
    }

    try {

        string url = argv[1];

        // Perform complete URL analysis
        URLAnalysis result = analyzeURL(url);

        // Convert analysis into JSON
        string jsonOutput = analysisToJson(result);

        // Send JSON response to Python backend
        cout << jsonOutput << endl;

        return 0;
    }
    catch (const exception& error) {

        cerr << "Analysis Error: "
             << error.what() << endl;

        return 1;
    }
}