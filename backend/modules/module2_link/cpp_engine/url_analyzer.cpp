/*
    Digital Safety Toolkit and Assitant
    Product: CyberShield AI
    Module 2: Link & Website Scam Analyzer

    Core C++ URL analysis engine.
*/

#include "url_analyzer.h"

#include <algorithm>
#include <cctype>
#include <sstream>
#include <string>

using namespace std;

// 1. Convert text into lowercase
string toLowerCase(string text) {
    transform(
        text.begin(),
        text.end(),
        text.begin(),
        [](unsigned char ch) {
            return static_cast<char>(tolower(ch));
        }
    );

    return text;
}

// 2. Add a finding to the report
void addFinding(URLAnalysis& result, const string& finding) {
    if (result.findingCount < 10) {
        result.findings[result.findingCount] = finding;
        result.findingCount++;
    }
}

// 3. Extract domain from URL
string extractDomain(const string& url) {
    size_t schemePosition = url.find("://");

    if (schemePosition == string::npos) {
        return "";
    }

    size_t start = schemePosition + 3;
    size_t end = url.find_first_of("/?#", start);

    string host = (end == string::npos)
        ? url.substr(start)
        : url.substr(start, end - start);

    // Remove user information
    size_t atPosition = host.rfind('@');

    if (atPosition != string::npos) {
        host = host.substr(atPosition + 1);
    }

    // Remove port
    size_t portPosition = host.find(':');

    if (portPosition != string::npos) {
        host = host.substr(0, portPosition);
    }

    return toLowerCase(host);
}

// 4. Validate URL format
bool validateURL(const string& url) {
    if (url.empty() || url.length() > 2048) {
        return false;
    }

    if (url.find_first_of(" \t\r\n") != string::npos) {
        return false;
    }

    size_t schemePosition = url.find("://");

    if (schemePosition == string::npos) {
        return false;
    }

    string scheme = toLowerCase(url.substr(0, schemePosition));

    if (scheme != "http" && scheme != "https") {
        return false;
    }

    string domain = extractDomain(url);

    if (domain.empty()) {
        return false;
    }

    if (domain.find('.') == string::npos &&
        domain != "localhost") {
        return false;
    }

    if (domain.front() == '.' || domain.back() == '.') {
        return false;
    }

    return true;
}

// 5. Check IPv4 address
bool isIPAddress(const string& domain) {
    stringstream stream(domain);
    string part;
    int count = 0;

    while (getline(stream, part, '.')) {
        if (part.empty() || part.length() > 3) {
            return false;
        }

        for (char ch : part) {
            if (!isdigit(static_cast<unsigned char>(ch))) {
                return false;
            }
        }

        int number = stoi(part);

        if (number > 255) {
            return false;
        }

        count++;
    }

    return count == 4;
}

// 6. Analyze URL
URLAnalysis analyzeURL(const string& url) {
    URLAnalysis result{};

    result.originalURL = url;
    result.domain = extractDomain(url);
    result.protocol = "";
    result.riskLevel = "UNKNOWN";
    result.recommendation = "";
    result.riskScore = 0;

    result.isValid = false;
    result.usesHTTPS = false;
    result.hasIPAddress = false;
    result.hasSuspiciousKeywords = false;
    result.findingCount = 0;

    if (!validateURL(url)) {
        result.riskLevel = "INVALID";
        result.recommendation =
            "Enter a properly formatted HTTP or HTTPS website URL.";

        addFinding(result, "Invalid or unsupported URL format.");
        return result;
    }

    // Important: mark valid URL
    result.isValid = true;

    string lowerURL = toLowerCase(url);

    // Protocol analysis
    if (lowerURL.find("https://") == 0) {
        result.protocol = "HTTPS";
        result.usesHTTPS = true;
    }
    else {
        result.protocol = "HTTP";
        result.usesHTTPS = false;
        result.riskScore += 20;

        addFinding(result, "Website uses HTTP instead of HTTPS.");
    }

    // IP address analysis
    result.hasIPAddress = isIPAddress(result.domain);

    if (result.hasIPAddress) {
        result.riskScore += 30;

        addFinding(
            result,
            "Website uses an IP address instead of a normal domain."
        );
    }

    // Suspicious keyword analysis
    const string suspiciousKeywords[] = {
        "login", "verify", "account",
        "secure", "password", "banking",
        "wallet", "update", "confirm"
    };

    const int keywordCount = 9;

    for (int i = 0; i < keywordCount; i++) {
        if (lowerURL.find(suspiciousKeywords[i]) != string::npos) {
            result.hasSuspiciousKeywords = true;
            result.riskScore += 5;

            addFinding(
                result,
                "Suspicious keyword found: " +
                suspiciousKeywords[i]
            );
        }
    }

    // Internationalized domain indicator
    if (result.domain.find("xn--") != string::npos) {
        result.riskScore += 20;

        addFinding(
            result,
            "Domain contains an internationalized encoding pattern (xn--)."
        );
    }

    // Hyphen analysis
    int hyphenCount = 0;

    for (char ch : result.domain) {
        if (ch == '-') {
            hyphenCount++;
        }
    }

    if (hyphenCount >= 3) {
        result.riskScore += 15;

        addFinding(
            result,
            "Domain contains an unusually high number of hyphens."
        );
    }

    // Domain length analysis
    if (result.domain.length() > 30) {
        result.riskScore += 10;

        addFinding(result, "Domain name is unusually long.");
    }

    // URL length analysis
    if (url.length() > 150) {
        result.riskScore += 10;

        addFinding(result, "URL is unusually long.");
    }

    // Special character analysis
    if (url.find('@') != string::npos) {
        result.riskScore += 25;

        addFinding(
            result,
            "URL contains an @ symbol that may obscure the actual host."
        );
    }

    // Maximum score
    if (result.riskScore > 100) {
        result.riskScore = 100;
    }

    // Risk classification
    if (result.riskScore >= 60) {
        result.riskLevel = "HIGH";

        result.recommendation =
            "Avoid opening this link until its destination is independently verified.";
    }
    else if (result.riskScore >= 30) {
        result.riskLevel = "MEDIUM";

        result.recommendation =
            "Use caution and independently verify the website before sharing information.";
    }
    else {
        result.riskLevel = "LOW";

        result.recommendation =
            "No major suspicious indicators were detected by local analysis. "
            "This does not guarantee that the website is safe.";
    }

    if (result.findingCount == 0) {
        addFinding(
            result,
            "No suspicious indicators were detected by the local checks."
        );
    }

    return result;
}

// 7. Escape JSON characters
string escapeJSON(const string& text) {
    string output;

    for (char ch : text) {
        switch (ch) {
            case '"':
                output += "\\\"";
                break;

            case '\\':
                output += "\\\\";
                break;

            case '\n':
                output += "\\n";
                break;

            case '\r':
                output += "\\r";
                break;

            case '\t':
                output += "\\t";
                break;

            default:
                if (static_cast<unsigned char>(ch) < 32) {
                    output += ' ';
                }
                else {
                    output += ch;
                }
        }
    }

    return output;
}

// 8. Convert analysis into JSON
string analysisToJson(const URLAnalysis& result) {
    ostringstream json;

    json << "{";

    json << "\"url\":\""
         << escapeJSON(result.originalURL) << "\",";

    json << "\"domain\":\""
         << escapeJSON(result.domain) << "\",";

    json << "\"protocol\":\""
         << escapeJSON(result.protocol) << "\",";

    json << "\"valid\":"
         << (result.isValid ? "true" : "false") << ",";

    json << "\"https\":"
         << (result.usesHTTPS ? "true" : "false") << ",";

    json << "\"ip_address\":"
         << (result.hasIPAddress ? "true" : "false") << ",";

    json << "\"suspicious_keywords\":"
         << (result.hasSuspiciousKeywords ? "true" : "false") << ",";

    json << "\"risk_score\":"
         << result.riskScore << ",";

    json << "\"risk_level\":\""
         << escapeJSON(result.riskLevel) << "\",";

    json << "\"findings\":[";

    for (int i = 0; i < result.findingCount; i++) {
        if (i > 0) {
            json << ",";
        }

        json << "\""
             << escapeJSON(result.findings[i])
             << "\"";
    }

    json << "],";

    json << "\"recommendation\":\""
         << escapeJSON(result.recommendation) << "\"";

    json << "}";

    return json.str();
}