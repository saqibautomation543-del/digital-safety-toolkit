#include "assistance_engine.h"

#include <algorithm>
#include <cctype>
#include <sstream>
#include <string>
#include <vector>

using namespace std;

namespace {

string to_lowercase(const string& text) {
    string result = text;

    transform(result.begin(), result.end(), result.begin(),
        [](unsigned char c) {
            return static_cast<char>(tolower(c));
        });

    return result;
}

bool contains_keyword(
    const string& text,
    const vector<string>& keywords,
    vector<string>& matched
) {
    bool found = false;

    for (const string& keyword : keywords) {
        if (text.find(keyword) != string::npos) {
            found = true;

            if (find(matched.begin(), matched.end(), keyword)
                == matched.end()) {
                matched.push_back(keyword);
            }
        }
    }

    return found;
}

string escape_json(const string& text) {
    string result;

    for (char c : text) {
        switch (c) {
            case '"': result += "\\\""; break;
            case '\\': result += "\\\\"; break;
            case '\n': result += "\\n"; break;
            case '\r': result += "\\r"; break;
            case '\t': result += "\\t"; break;
            default: result += c;
        }
    }

    return result;
}

string create_json_array(const vector<string>& values) {
    stringstream output;
    output << "[";

    for (size_t i = 0; i < values.size(); i++) {
        if (i > 0) output << ",";
        output << "\"" << escape_json(values[i]) << "\"";
    }

    output << "]";
    return output.str();
}

}

string analyze_problem(const string& user_input) {

    string text = to_lowercase(user_input);

    string category = "general_safety";
    string urgency = "normal";

    vector<string> matched_keywords;

    vector<string> danger_keywords = {
        "emergency",
        "immediate danger",
        "in danger",
        "danger right now",
        "threatening me",
        "someone is threatening",
        "physical threat",
        "physical danger",
        "kidnap",
        "kidnapping",
        "being followed",
        "jaan se maar",
        "maar raha",
        "ghar mein ghus",
        "abhi khatra"
    };

    vector<string> harassment_keywords = {
        "harassment",
        "harass",
        "stalking",
        "stalk",
        "blackmail",
        "dhamki",
        "women safety",
        "online abuse",
        "private photos",
        "private pictures",
        "tang kar"
    };

    vector<string> financial_keywords = {
        "financial fraud",
        "money fraud",
        "fraud",
        "scam",
        "easypaisa",
        "jazzcash",
        "bank transfer",
        "bank officer",
        "bank representative",
        "pretending to be a bank",
        "asked for my otp",
        "otp",
        "one time password",
        "pin code",
        "payment fraud",
        "money stolen",
        "unauthorized payment",
        "unauthorised payment",
        "unauthorized transaction",
        "unauthorised transaction",
        "unauthorized paisay transfer",
        "account debited",
        "unknown transaction"
    };

    vector<string> cyber_keywords = {
        "cybercrime",
        "cyber crime",
        "hacked",
        "hacking",
        "account hack",
        "whatsapp",
        "facebook",
        "instagram",
        "gmail",
        "fake profile",
        "fake account",
        "password changed",
        "data leak"
    };

    vector<string> document_keywords = {
        "cnic gum",
        "cnic lost",
        "lost cnic",
        "lost my cnic",
        "i lost my cnic",
        "my cnic is lost",
        "cnic is lost",
        "cnic missing",
        "cnic kho",
        "identity card lost",
        "lost identity card",
        "passport lost",
        "lost passport",
        "passport gum",
        "documents lost",
        "document lost",
        "lost document",
        "license lost"
    };

    vector<string> police_keywords = {
        "police complaint",
        "police report",
        "fir",
        "police station",
        "report to police",
        "police help"
    };

    vector<string> government_keywords = {
        "government scheme",
        "government service",
        "official portal",
        "government portal",
        "citizen portal",
        "sarkari scheme",
        "government office"
    };

    // Category selection: highest priority first.

    if (contains_keyword(text, danger_keywords, matched_keywords)) {
        category = "immediate_danger";
    }
    else if (contains_keyword(text, harassment_keywords, matched_keywords)) {
        category = "harassment_women_safety";
    }
    else if (contains_keyword(text, financial_keywords, matched_keywords)) {
        category = "financial_fraud";
    }
    else if (contains_keyword(text, cyber_keywords, matched_keywords)) {
        category = "cybercrime";
    }
    else if (contains_keyword(text, document_keywords, matched_keywords)) {
        category = "lost_documents";
    }
    else if (contains_keyword(text, police_keywords, matched_keywords)) {
        category = "police_complaint";
    }
    else if (contains_keyword(text, government_keywords, matched_keywords)) {
        category = "government_services";
    }

    // Critical urgency: active danger or ongoing financial loss.

    vector<string> critical_keywords = {
        "emergency",
        "immediate danger",
        "in danger",
        "danger right now",
        "threatening me",
        "someone is threatening",
        "physical danger",
        "kidnap",
        "kidnapping",
        "being followed",
        "jaan se maar",
        "abhi khatra",
        "transaction happening right now",
        "money is being transferred",
        "account is being drained",
        "unauthorized transaction happening",
        "fraud is happening right now"
    };

    // High urgency: reported fraud, loss or account compromise.

    vector<string> high_keywords = {
        "threat",
        "dhamki",
        "blackmail",
        "fraud",
        "money stolen",
        "account hacked",
        "harassment",
        "stalking",
        "otp",
        "unauthorized payment",
        "unauthorised payment",
        "unauthorized transaction",
        "unauthorised transaction",
        "unauthorized paisay transfer",
        "unknown transaction",
        "account debited",
        "paisay nikal liye",
        "paise nikal liye",
        "money transferred without permission",
        "payment fraud"
    };

    if (contains_keyword(text, critical_keywords, matched_keywords)) {
        urgency = "critical";
    }
    else if (contains_keyword(text, high_keywords, matched_keywords)) {
        urgency = "high";
    }

    stringstream output;

    output
        << "{"
        << "\"category\":\"" << category << "\","
        << "\"urgency\":\"" << urgency << "\","
        << "\"matched_keywords\":"
        << create_json_array(matched_keywords)
        << "}";

    return output.str();
}