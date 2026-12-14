#include "scam_analyzer.h"
#include <algorithm>
#include <cctype>

// Convert text into lowercase
string toLowerCase(string text) {
    transform(text.begin(), text.end(), text.begin(),
        [](unsigned char character) {
            return tolower(character);
        });

    return text;
}

// Check whether text contains a keyword
bool containsKeyword(string message, vector<string> keywords) {
    for (int i = 0; i < keywords.size(); i++) {
        if (message.find(keywords[i]) != string::npos) {
            return true;
        }
    }

    return false;
}

// Main SMS analysis function
ScamResult analyzeSMS(
    string sender,
    string message,
    vector<string> officialSenders
) {
    ScamResult result;

    int score = 0;

    string lowerSender = toLowerCase(sender);
    string lowerMessage = toLowerCase(message);

    // 1. Verify sender
    result.senderStatus = "UNVERIFIED";

    for (int i = 0; i < officialSenders.size(); i++) {
        if (lowerSender == toLowerCase(officialSenders[i])) {
            result.senderStatus = "MATCHED";
            break;
        }
    }

    if (result.senderStatus == "UNVERIFIED") {
        score += 10;
    }

    // 2. Check sensitive information requests
    vector<string> sensitiveRequests = {
        "share otp",
        "send otp",
        "provide otp",
        "tell otp",
        "share pin",
        "send pin",
        "share password",
        "send password",
        "enter your pin",
        "enter your password"
    };

    if (containsKeyword(lowerMessage, sensitiveRequests)) {
        score += 40;
    }

    // 3. Check urgent or threatening language
    vector<string> urgentWords = {
        "urgent",
        "immediately",
        "account blocked",
        "account suspended",
        "final warning",
        "within 24 hours",
        "verify now"
    };

    if (containsKeyword(lowerMessage, urgentWords)) {
        score += 15;
    }

    // 4. Check suspicious payment demands
    vector<string> paymentWords = {
        "send money",
        "transfer money",
        "pay immediately",
        "payment required",
        "send payment",
        "account verification fee"
    };

    if (containsKeyword(lowerMessage, paymentWords)) {
        score += 25;
    }

    // 5. Check suspicious links
    vector<string> linkWords = {
        "http://",
        "https://",
        "www."
    };

    if (containsKeyword(lowerMessage, linkWords)) {
        score += 15;
    }

    // 6. Calculate final risk score
    if (score > 100) {
        score = 100;
    }

    result.riskScore = score;

    // 7. Set risk level and recommendation
    if (score >= 70) {
        result.riskLevel = "CRITICAL";
        result.recommendation =
            "Do not respond or share sensitive information. "
            "Contact your institution through its official channel.";
    }
    else if (score >= 40) {
        result.riskLevel = "HIGH";
        result.recommendation =
            "Treat this message with caution. Verify it independently "
            "through the institution's official contact details.";
    }
    else if (score >= 20) {
        result.riskLevel = "MEDIUM";
        result.recommendation =
            "Check the message carefully before taking any action.";
    }
    else {
        result.riskLevel = "LOW";
        result.recommendation =
            "No major suspicious pattern was detected. "
            "Still verify important requests independently.";
    }

    return result;
}