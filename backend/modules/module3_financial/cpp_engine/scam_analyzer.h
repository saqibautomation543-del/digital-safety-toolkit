#ifndef SCAM_ANALYZER_H
#define SCAM_ANALYZER_H

#include <iostream>
#include <string>
#include <vector>

using namespace std;

struct ScamResult {
    string senderStatus;
    string riskLevel;
    string recommendation;
    int riskScore;
};

ScamResult analyzeSMS(
    string sender,
    string message,
    vector<string> officialSenders
);

#endif