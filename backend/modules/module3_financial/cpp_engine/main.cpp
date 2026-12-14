#include "scam_analyzer.h"

int main() {
    string sender;
    string message;
    int totalSenders;

    vector<string> officialSenders;

    // Receive sender ID
    getline(cin, sender);

    // Receive SMS message
    getline(cin, message);

    // Receive number of official senders
    cin >> totalSenders;
    cin.ignore();

    // Receive official sender list
    for (int i = 0; i < totalSenders; i++) {
        string officialSender;
        getline(cin, officialSender);

        officialSenders.push_back(officialSender);
    }

    // Analyze SMS
    ScamResult result = analyzeSMS(
        sender,
        message,
        officialSenders
    );

    // Return analysis results
    cout << result.senderStatus << endl;
    cout << result.riskLevel << endl;
    cout << result.riskScore << endl;
    cout << result.recommendation << endl;

    return 0;
}