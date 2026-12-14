#include <iostream>
#include <string>
#include <algorithm>
#include <cctype>
using namespace std;

// Structure for recovery information
struct RecoveryCase {
    string platform;
    string issue;
    string category;
    string risk;
    string priority;
    string recommendation;
};

// Convert text to lowercase
string toLowerCase(string text) {
    transform(text.begin(), text.end(), text.begin(),
        [](unsigned char c) {
            return static_cast<char>(tolower(c));
        });
    return text;
}

// Check whether text contains a keyword
bool containsKeyword(string text, string keyword) {
    return text.find(keyword) != string::npos;
}

// Check multiple keywords
bool containsAny(string text, string words[], int size) {
    for (int i = 0; i < size; i++) {
        if (containsKeyword(text, words[i])) {
            return true;
        }
    }
    return false;
}

// Determine incident category
string classifyIncident(string issue) {

    issue = toLowerCase(issue);

    string otpWords[] = {
        "otp", "verification code", "one time password"
    };

    string fraudWords[] = {
        "unauthorized transaction", "money stolen",
        "money deducted", "payment fraud",
        "sent money", "financial fraud",
        "transaction fraud"
    };

    string phishingWords[] = {
        "phishing", "fake link", "suspicious link",
        "fake website", "fraud website"
    };

    string hackedWords[] = {
        "hacked", "account stolen", "unauthorized access",
        "someone logged in", "password changed"
    };

    string impersonationWords[] = {
        "impersonation", "fake account",
        "pretending to be me", "identity misuse"
    };

    if (containsAny(issue, otpWords, 3)) {
        return "OTP Scam";
    }
    else if (containsAny(issue, fraudWords, 6)) {
        return "Financial Fraud";
    }
    else if (containsAny(issue, phishingWords, 5)) {
        return "Phishing";
    }
    else if (containsAny(issue, hackedWords, 5)) {
        return "Account Compromise";
    }
    else if (containsAny(issue, impersonationWords, 4)) {
        return "Identity Impersonation";
    }

    return "General Account Security";
}

// Determine risk level
string calculateRisk(string platform, string issue) {

    platform = toLowerCase(platform);
    issue = toLowerCase(issue);

    string highRiskWords[] = {
        "hacked", "stolen", "unauthorized",
        "money deducted", "money stolen",
        "unauthorized transaction", "otp shared",
        "shared otp", "account takeover",
        "password changed without permission"
    };

    string mediumRiskWords[] = {
        "suspicious", "unknown login", "fake link",
        "phishing", "fake account", "strange message",
        "unknown transaction"
    };

    if (containsAny(issue, highRiskWords, 10)) {
        return "HIGH";
    }

    if (containsAny(issue, mediumRiskWords, 7)) {
        return "MEDIUM";
    }

    return "LOW";
}

// Determine priority
string calculatePriority(string risk) {

    if (risk == "HIGH") {
        return "URGENT";
    }
    else if (risk == "MEDIUM") {
        return "MODERATE";
    }

    return "NORMAL";
}

// Generate platform-specific recommendation
string generateRecommendation(string platform, string risk) {

    platform = toLowerCase(platform);

    if (platform == "banking" ||
        platform == "bank" ||
        platform == "easypaisa" ||
        platform == "jazzcash") {

        return "Contact your bank or wallet provider through its official channel. If an unauthorized transaction occurred, request an immediate account security review.";
    }

    if (platform == "facebook") {
        return "Use Facebook's official account recovery process. Secure your password and review active login sessions.";
    }

    if (platform == "whatsapp") {
        return "Use the official WhatsApp app to secure your account. Never share your verification code with anyone.";
    }

    if (platform == "gmail") {
        return "Use Google's official account recovery process. Review your password, recovery details and account security settings.";
    }

    if (risk == "HIGH") {
        return "Secure the affected account immediately. Change compromised credentials and contact the relevant official service.";
    }

    return "Do not share passwords, OTPs or PINs. Review your account security and use official support channels.";
}

// Escape special characters for valid JSON
string escapeJSON(string text) {

    string result = "";

    for (char c : text) {

        switch (c) {

            case '"':
                result += "\\\"";
                break;

            case '\\':
                result += "\\\\";
                break;

            case '\n':
                result += "\\n";
                break;

            case '\r':
                result += "\\r";
                break;

            case '\t':
                result += "\\t";
                break;

            case '\b':
                result += "\\b";
                break;

            case '\f':
                result += "\\f";
                break;

            default:
                result += c;
        }
    }

    return result;
}

// Main recovery analysis function
string analyzeRecovery(string platform, string issue) {

    RecoveryCase currentCase;

    currentCase.platform = platform;
    currentCase.issue = issue;

    currentCase.category = classifyIncident(issue);

    currentCase.risk = calculateRisk(
        platform,
        issue
    );

    currentCase.priority = calculatePriority(
        currentCase.risk
    );

    currentCase.recommendation =
        generateRecommendation(
            platform,
            currentCase.risk
        );

    // Create JSON response
    string result = "{";

    result += "\"success\":true,";
    result += "\"engine\":\"C++ Core Engine\",";
    result += "\"platform\":\"" +
              escapeJSON(currentCase.platform) + "\",";
    result += "\"category\":\"" +
              escapeJSON(currentCase.category) + "\",";
    result += "\"risk\":\"" +
              currentCase.risk + "\",";
    result += "\"priority\":\"" +
              currentCase.priority + "\",";
    result += "\"recommendation\":\"" +
              escapeJSON(currentCase.recommendation) + "\"";

    result += "}";

    return result;
}