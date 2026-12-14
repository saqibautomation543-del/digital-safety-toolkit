"""
CyberShield AI
Module 1: AI Cyber Recovery Assistant

Pakistan-focused defensive cybersecurity guidance.
This engine provides guidance only. It does not access
or recover accounts or financial transactions.
"""

# =========================================================
# 1. OFFICIAL ACCOUNT RESOURCES
# =========================================================

OFFICIAL_RESOURCES = {
    "facebook": {
        "name": "Facebook",
        "recovery": "https://www.facebook.com/hacked",
        "help": "https://www.facebook.com/help/",
        "security": "https://www.facebook.com/security"
    },
    "whatsapp": {
        "name": "WhatsApp",
        "recovery": "https://faq.whatsapp.com/",
        "help": "https://faq.whatsapp.com/",
        "security": "https://faq.whatsapp.com/"
    },
    "gmail": {
        "name": "Gmail / Google Account",
        "recovery": "https://accounts.google.com/signin/recovery",
        "help": "https://support.google.com/accounts/",
        "security": "https://myaccount.google.com/security"
    }
}


# =========================================================
# 2. EMERGENCY CONTACTS
# =========================================================

EMERGENCY_CONTACTS = {
    "police": {
        "name": "Police Emergency",
        "number": "15",
        "purpose": "Immediate physical danger or emergency"
    },
    "rescue": {
        "name": "Rescue 1122",
        "number": "1122",
        "purpose": "Medical emergency and rescue, where available"
    },
    "fire": {
        "name": "Fire Brigade",
        "number": "16",
        "purpose": "Fire emergency in Punjab"
    },
    "edhi": {
        "name": "Edhi Ambulance",
        "number": "115",
        "purpose": "Ambulance assistance"
    },
    "punjab_police_complaint": {
        "name": "Punjab Police Complaint Helpline",
        "number": "1787",
        "purpose": "Punjab Police complaint escalation"
    }
}


# =========================================================
# 3. CYBERCRIME REPORTING
# =========================================================

CYBERCRIME_REPORTING = {
    "primary_agency": "National Cyber Crime Investigation Agency (NCCIA)",
    "nccia_helpline": "1799",
    "nccia_portal": "https://complaint.nccia.gov.pk/",
    "nccia_website": "https://www.nccia.gov.pk/",
    "reporting_steps": [
        "Describe what happened and when.",
        "Save relevant screenshots and original messages.",
        "Save suspicious profile links, phone numbers and URLs.",
        "Keep transaction IDs and payment receipts.",
        "Prepare a short timeline of the incident.",
        "Use the official NCCIA complaint portal.",
        "Keep the complaint reference number."
    ]
}


# =========================================================
# 4. FINANCIAL SUPPORT
# =========================================================

FINANCIAL_SUPPORT = {
    "easypaisa": {
        "name": "Easypaisa",
        "official_website": "https://easypaisa.com.pk/",
        "contact_page": "https://easypaisa.com.pk/contact-us/",
        "guidance": [
            "Contact Easypaisa through its official support channels.",
            "Report unauthorized transactions immediately.",
            "Request account protection and transaction investigation.",
            "Save the transaction ID, amount and time.",
            "Keep the complaint reference number.",
            "Report suspected cybercrime to NCCIA."
        ]
    },
    "jazzcash": {
        "name": "JazzCash",
        "official_website": "https://www.jazzcash.com.pk/",
        "contact_page": "https://www.jazzcash.com.pk/contact-us/",
        "guidance": [
            "Contact JazzCash through its official support channels.",
            "Report unauthorized transactions immediately.",
            "Request account protection and investigation.",
            "Save the transaction ID, amount and time.",
            "Keep the complaint reference number.",
            "Report suspected cybercrime to NCCIA."
        ]
    },
    "banking": {
        "name": "Bank Account / Card Fraud",
        "official_support": (
            "Contact your bank using the helpline on its official "
            "website, card or banking application."
        ),
        "sbp_complaint": "https://sunwai.sbp.org.pk/",
        "banking_mohtasib": "https://www.bankingmohtasib.gov.pk/",
        "guidance": [
            "Contact your bank through an official channel.",
            "Report unauthorized transactions.",
            "Ask the bank to secure affected digital banking access.",
            "Ask about blocking a compromised card if necessary.",
            "Save transaction IDs, receipts and complaint references.",
            "Use SBP Sunwai if escalation is required.",
            "Check whether Banking Mohtasib is the appropriate next channel.",
            "Report suspected cybercrime to NCCIA."
        ]
    }
}


# =========================================================
# 5. INCIDENT GUIDANCE
# =========================================================

INCIDENT_GUIDANCE = {

    "account_hacked": {
        "name": "Hacked Account",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Use the platform's official account recovery process.",
            "Recover access through your registered recovery method.",
            "Change your password after regaining access.",
            "Review active sessions and remove unfamiliar devices.",
            "Check recovery email and phone details.",
            "Enable two-factor authentication.",
            "Inform contacts if suspicious messages were sent."
        ]
    },

    "account_impersonation": {
        "name": "Fake Profile / Impersonation",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Save the fake profile link and screenshots.",
            "Report the profile through the platform.",
            "Warn affected contacts about possible impersonation.",
            "Do not threaten or engage with the impersonator.",
            "Report suspected fraud or harassment to NCCIA."
        ]
    },

    "whatsapp_scam": {
        "name": "WhatsApp Scam or Account Takeover",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Never share your WhatsApp verification code.",
            "If access is lost, use the official app registration process.",
            "Review Linked Devices and remove unfamiliar sessions.",
            "Enable two-step verification.",
            "Warn contacts if someone is impersonating you.",
            "Report suspicious accounts through WhatsApp."
        ]
    },

    "gmail_compromise": {
        "name": "Gmail / Google Account Compromise",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Use Google's official account recovery process.",
            "Change your password after regaining access.",
            "Review recent security activity.",
            "Remove unfamiliar signed-in devices.",
            "Check recovery email and phone details.",
            "Review forwarding rules and unfamiliar account access.",
            "Enable two-step verification."
        ]
    },

    "bank_fraud": {
        "name": "Banking Fraud",
        "risk": "CRITICAL",
        "priority": "IMMEDIATE",
        "steps": [
            "Contact your bank immediately through its official helpline.",
            "Report the transaction and request urgent account protection.",
            "Ask about blocking compromised cards or digital access.",
            "Save transaction ID, amount, date and time.",
            "Keep the bank complaint reference number.",
            "Report suspected cybercrime through NCCIA."
        ]
    },

    "wallet_fraud": {
        "name": "Easypaisa / JazzCash Fraud",
        "risk": "CRITICAL",
        "priority": "IMMEDIATE",
        "steps": [
            "Contact the wallet provider immediately.",
            "Report unauthorized payment or account activity.",
            "Request account protection and transaction investigation.",
            "Save the transaction ID and receipt.",
            "Never share your PIN or OTP.",
            "Report suspected cybercrime through NCCIA."
        ]
    },

    "fake_payment": {
        "name": "Fake Payment Screenshot / Confirmation",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Do not trust a payment screenshot alone.",
            "Check the actual transaction in your own account.",
            "Save the buyer's messages and payment evidence.",
            "Contact your payment provider if suspicious activity appears.",
            "Report suspected fraud through an official channel."
        ]
    },

    "online_shopping": {
        "name": "Online Shopping Fraud",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Save the seller's profile, website and conversation.",
            "Preserve order details and payment receipts.",
            "Contact your bank or wallet provider if money was transferred.",
            "Use the platform's official dispute process.",
            "Report suspected cybercrime to NCCIA."
        ]
    },

    "phishing": {
        "name": "Phishing / Fake Login Link",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Do not open the suspicious link again.",
            "Do not enter passwords or verification codes.",
            "If credentials were entered, change them through the official website.",
            "Review recent account activity.",
            "Enable two-factor authentication.",
            "Report the suspicious message or website."
        ]
    },

    "otp_scam": {
        "name": "OTP / Verification Code Scam",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Never share OTPs, PINs or verification codes.",
            "Contact the affected service through official support.",
            "Secure the affected account.",
            "Review recent transactions and account activity.",
            "Report unauthorized financial activity to your provider."
        ]
    },

    "fake_job_prize": {
        "name": "Fake Job / Prize / Lottery Scam",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Do not send additional money to claim a prize or job.",
            "Do not share identity documents with unknown contacts.",
            "Save the advertisement, profile and conversation.",
            "Contact your bank or wallet provider if payment was made.",
            "Report suspected cybercrime through NCCIA."
        ]
    },

    "harassment_blackmail": {
        "name": "Online Harassment / Blackmail",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Prioritize your immediate personal safety.",
            "Do not pay or send more information in response to threats.",
            "Preserve relevant messages and account links.",
            "Block and report the account where safe.",
            "Tell a trusted adult or trusted person who can help.",
            "Report cybercrime through NCCIA.",
            "If there is immediate physical danger, contact Police 15."
        ]
    },

    "identity_misuse": {
        "name": "Identity Misuse",
        "risk": "HIGH",
        "priority": "URGENT",
        "steps": [
            "Save evidence of the suspected misuse.",
            "Contact the relevant service or institution.",
            "Secure affected email and social accounts.",
            "Do not share additional identity documents with unknown people.",
            "Report suspected cybercrime through NCCIA."
        ]
    },

    "general": {
        "name": "General Cybersecurity Incident",
        "risk": "MEDIUM",
        "priority": "NORMAL",
        "steps": [
            "Stop interacting with suspicious messages or accounts.",
            "Preserve relevant evidence.",
            "Secure affected accounts and devices.",
            "Use official platform support resources.",
            "Report suspected cybercrime when appropriate."
        ]
    }
}


# =========================================================
# 6. INCIDENT KEYWORD MAP
# =========================================================

KEYWORD_MAP = {
    "account_hacked": [
        "hacked", "account hacked", "account stolen",
        "unauthorized login", "unknown login",
        "someone accessed my account", "account compromised"
    ],

    "account_impersonation": [
        "impersonation", "fake profile", "fake account",
        "someone pretending to be me", "using my identity"
    ],

    "whatsapp_scam": [
        "whatsapp scam", "whatsapp fraud",
        "fake whatsapp message", "whatsapp impersonation"
    ],

    "gmail_compromise": [
        "gmail hacked", "gmail compromised",
        "google account hacked", "gmail access stolen"
    ],

    "bank_fraud": [
        "bank fraud", "unauthorized bank transaction",
        "unauthorised bank transaction", "money stolen from bank",
        "bank account fraud", "atm fraud", "card fraud"
    ],

    "wallet_fraud": [
        "easypaisa fraud", "jazzcash fraud",
        "unauthorized wallet transaction",
        "unauthorised wallet transaction",
        "money stolen from wallet", "wallet fraud"
    ],

    "fake_payment": [
        "fake payment", "fake payment screenshot",
        "payment screenshot scam", "payment not received",
        "fake transaction receipt"
    ],

    "online_shopping": [
        "online shopping scam", "seller fraud",
        "online order fraud", "product not delivered",
        "shopping fraud"
    ],

    "phishing": [
        "phishing", "fake login page",
        "suspicious login link", "fake website",
        "password stealing link"
    ],

    "otp_scam": [
        "otp scam", "shared otp", "gave my otp",
        "otp fraud", "verification code scam",
        "shared verification code"
    ],

    "fake_job_prize": [
        "fake job", "job scam", "prize scam",
        "lottery scam", "fake winning message",
        "advance fee job"
    ],

    "harassment_blackmail": [
        "blackmail", "online harassment",
        "threatening messages", "cyber harassment",
        "online threats"
    ],

    "identity_misuse": [
        "identity theft", "cnic misuse",
        "personal information misused",
        "my photos misused", "identity misuse"
    ]
}


# =========================================================
# 7. FINANCIAL FRAUD INDICATOR CHECK
# =========================================================

def has_financial_fraud_indicators(issue):
    """Detect clear signs of unauthorized financial activity."""

    financial_keywords = [
        "unauthorized transaction",
        "unauthorised transaction",
        "money stolen",
        "money deducted",
        "money transferred without permission",
        "transaction without permission",
        "transaction i did not make",
        "unknown transaction",
        "unknown payment",
        "amount deducted",
        "balance stolen",
        "account emptied",
        "wallet emptied",
        "card fraud",
        "atm fraud",
        "payment fraud",
        "unauthorized withdrawal",
        "unauthorised withdrawal"
    ]

    text = issue.lower()

    return any(
        keyword in text
        for keyword in financial_keywords
    )


# =========================================================
# 8. INCIDENT CLASSIFICATION
# =========================================================

def classify_incident(issue):
    """Identify the most relevant incident category."""

    text = issue.lower()

    priority_order = [
        "bank_fraud",
        "wallet_fraud",
        "otp_scam",
        "gmail_compromise",
        "whatsapp_scam",
        "account_impersonation",
        "harassment_blackmail",
        "identity_misuse",
        "fake_payment",
        "online_shopping",
        "fake_job_prize",
        "phishing",
        "account_hacked"
    ]

    for category in priority_order:

        keywords = KEYWORD_MAP.get(category, [])

        if any(keyword in text for keyword in keywords):
            return category

    return "general"


# =========================================================
# 9. MAIN RECOVERY ANALYSIS FUNCTION
# =========================================================

def analyze_recovery(platform, issue):
    """
    Main recovery analysis function.

    Python provides incident classification and guidance.
    This function does not access or recover user accounts.
    """

    platform = str(platform).strip().lower()
    issue = str(issue).strip()

    supported_platforms = [
        "facebook",
        "whatsapp",
        "gmail",
        "banking",
        "bank",
        "easypaisa",
        "jazzcash"
    ]

    if platform not in supported_platforms:
        platform = "general"

    # Identify incident category.
    category = classify_incident(issue)

    # Override category only when financial fraud indicators exist.
    if has_financial_fraud_indicators(issue):

        if platform in ["banking", "bank"]:
            category = "bank_fraud"

        elif platform in ["easypaisa", "jazzcash"]:
            category = "wallet_fraud"

    # Select incident guidance.
    guidance = INCIDENT_GUIDANCE.get(
        category,
        INCIDENT_GUIDANCE["general"]
    )

    # Select official account resources.
    account_resources = OFFICIAL_RESOURCES.get(
        platform,
        {}
    )

    # Select financial support resources.
    financial_resources = {}

    if platform in ["banking", "bank"]:

        financial_resources = FINANCIAL_SUPPORT.get(
            "banking",
            {}
        )

    elif platform == "easypaisa":

        financial_resources = FINANCIAL_SUPPORT.get(
            "easypaisa",
            {}
        )

    elif platform == "jazzcash":

        financial_resources = FINANCIAL_SUPPORT.get(
            "jazzcash",
            {}
        )

    # Final structured response.
    return {
        "success": True,

        "platform": platform,

        "category": category,

        "incident": guidance.get(
            "name",
            "General cybersecurity concern"
        ),

        "risk": guidance.get(
            "risk",
            "MEDIUM"
        ),

        "priority": guidance.get(
            "priority",
            "NORMAL"
        ),

        "recovery_steps": guidance.get(
            "steps",
            []
        ),

        "account_resources": account_resources,

        "financial_support": financial_resources,

        "emergency_contacts": EMERGENCY_CONTACTS,

        "cybercrime_reporting": CYBERCRIME_REPORTING,

        "general_security_advice": [
            "Never share passwords, PINs or OTPs.",
            "Use official websites and applications.",
            "Enable two-factor authentication.",
            "Keep evidence of suspicious activity."
        ],

        "risk_note": guidance.get(
            "risk_note",
            ""
        ),

        "disclaimer": (
            "CyberShield AI provides guidance only. "
            "It cannot access, recover, block or modify accounts "
            "or financial transactions."
        ),

        "supported_categories": list(
            INCIDENT_GUIDANCE.keys()
        )
    }