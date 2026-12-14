#ifndef URL_ANALYZER_H
#define URL_ANALYZER_H

#include <string>
using namespace std;

struct URLAnalysis {
    string originalURL;
    string domain;
    string protocol;
    string riskLevel;
    string recommendation;

    int riskScore;

    bool isValid;
    bool usesHTTPS;
    bool hasIPAddress;
    bool hasSuspiciousKeywords;

    string findings[10];
    int findingCount;
};

string toLowerCase(string text);
bool validateURL(const string& url);
string extractDomain(const string& url);

URLAnalysis analyzeURL(const string& url);

void addFinding(
    URLAnalysis& result,
    const string& finding
);

string analysisToJson(const URLAnalysis& result);

#endif