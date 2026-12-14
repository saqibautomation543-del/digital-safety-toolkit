# Digital Safety Toolkit — Master Architecture, API & User Guide

**Project Name:** Digital Safety Toolkit  
**Tagline:** Your Safety Companion  
**Developer:** Muhammad Hashir (BS Artificial Intelligence, Emerson University Multan)  

---

## 1. System Architecture

```mermaid
flowchart TD
    UI["Frontend Website (HTML/CSS/JS — Port 8000 / Vercel)"] --> GW["Central API Gateway (Flask — Port 5000 / Railway $PORT)"]
    GW --> M1["Module 1: Recovery Assistant (Port 5001)"]
    GW --> M2["Module 2: Link & Website Checker (Port 5002)"]
    GW --> M3["Module 3: Financial SMS Analyzer (Port 5003)"]
    GW --> M4["Module 4: Safety Assistance (Port 5004)"]

    M1 --> M1CPP["cybershield.exe + Python Rule Engine"]
    M1 --> M1AI["Gemini AI / OpenAI API (optional)"]
    M2 --> M2CPP["url_analyzer.exe + Python Fallback"]
    M2 --> M2GSB["Google Safe Browsing API v4 (optional)"]
    M3 --> M3CPP["scam_analyzer.exe + Python Fallback"]
    M3 --> DB3["shared_database/financial_database.json (44 institutions)"]
    M4 --> M4CPP["assistance_engine.exe + Python Fallback"]
    M4 --> DB4["assistance_database.json & official_resources.json"]
```

---

## 2. API Endpoint Reference (Central Gateway)

Base URL (Local): `http://127.0.0.1:5000`

| Endpoint | Method | Request JSON | Response Highlights |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | — | `all_modules_connected`, `modules`, `diagnostics` |
| `/api/recovery` | `POST` | `{"platform": "gmail", "issue": "..."}` | `final_response`, `response_mode`, `final_risk`, `official_resources` |
| `/api/analyze-link` | `POST` | `{"url": "https://example.com"}` | `analysis` (`risk_level`, `risk_score`, `findings`, `safe_browsing`) |
| `/api/institutions` | `GET` | — | `institutions` (44 Pakistani banks & mobile wallets) |
| `/api/financial` | `POST` | `{"institution": "HBL", "sender": "Unknown", "message": "..."}` | `sender_status` (`MATCHED`/`UNVERIFIED`), `risk_level`, `risk_score`, `recommendation` |
| `/api/assist` | `POST` | `{"problem": "..."}` | `category`, `urgency`, `recommended_steps`, `official_resources` |

---

## 3. Database Documentation
- `backend/shared_database/financial_database.json`: Stores 44 financial institutions with `name`, `sms_sender_ids`, and `sms_sender_numbers` used by Module 3.
- `backend/modules/module4_safety/assistance_database.json`: Guidance playbooks across 8 safety categories (`immediate_danger`, `harassment_women_safety`, `financial_fraud`, `cybercrime`, `lost_documents`, `police_complaint`, `government_services`, `general_safety`).
- `backend/modules/module4_safety/official_resources.json`: Verified emergency and public-service contacts (Police `15`, Rescue `1122`, Virtual Women Police Station, NCCIA `1799`, NADRA `1777`).

---

## 4. Deployment & Local Startup Guide

### Localhost (Windows)
1. Install Python dependencies: `pip install -r backend/requirements.txt`
2. Double-click `start_project.bat` (or run `python backend/start_all.py` + `python -m http.server 8000 --directory frontend`).
3. Open `http://127.0.0.1:8000`.

### Cloud Deployment (Railway + Vercel)
- **Backend (Railway):** Deploy the `backend/` folder. `Procfile` runs `web: python start_all.py`, which launches Modules 1–4 internally and exposes `gateway.py` on `$PORT`.
- **Environment Variables (Railway):** Copy keys from `backend/.env.example`:
  - `GEMINI_API_KEY`, `OPENAI_API_KEY`, `AI_PROVIDER`
  - `GOOGLE_SAFE_BROWSING_API_KEY`
  - `ALLOWED_ORIGINS` (e.g. `https://dst-vercel-deploy.vercel.app`)
- **Frontend (Vercel):** Deploy `frontend/` and set `API_BASE_URL` in `frontend/config.js` to your Railway Gateway HTTPS URL.

---

## 5. User Safety Notice & Limitations
- This toolkit provides **guidance and risk indicators only**; it does not directly recover accounts, guarantee website safety, or contact emergency authorities on your behalf.
- **Never** enter passwords, PINs, OTPs, or complete banking credentials into any form.
