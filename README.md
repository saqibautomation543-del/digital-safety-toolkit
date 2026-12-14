# Digital Safety Toolkit — Your Safety Companion

**Developer:** Muhammad Hashir — BS Artificial Intelligence, Emerson University Multan  
**Architecture:** Multi-page Crystal 3D Frontend (`frontend/`) + Central Flask API Gateway (`backend/gateway.py`) + 4 Independent Python/C++ Modules (`backend/modules/`)

---

## 1. Repository Layout & Archive Mapping

The original archive (`Original Files.zip`) contained a root static web app (`index.html`, `config.js`, `assets/`, `pages/`), an alternate `frontend/` folder, `frontend_backup/`, `gateway.py`, `Module 1`–`Module 4`, and `shared_database/`. While the master plan references `DST_Vercel_Deploy` and `DST_Backend_Deploy`, those folder names were absent from the ZIP and map cleanly as follows:

| Clean Working Folder | Maps From Original Archive | Purpose & Deploy Target |
| :--- | :--- | :--- |
| `frontend/` | Root static app (`index.html`, `config.js`, `assets/`, `pages/link.html`, etc.) | Static web UI (Vercel publish root: `frontend`) |
| `backend/` | `gateway.py`, `Module 1`–`Module 4`, `shared_database/` | API Gateway + 4 Modules (Railway root: `backend`) |
| `docs/PROJECT_REPORT.md` | Master Project Plan | Architecture, database & user guide |

> **Security Note:** The original `Module 1/backend/.env` inside the archive contained a credential entry and was excluded from this working copy. Always supply secrets via environment variables or untracked `.env` files (never committed).

---

## 2. Prerequisites & Setup (Localhost)

- **Python:** 3.10+ (tested on Python 3.12)
- **C++ Compiler (Optional for native rebuild):** `g++` (C++17) — if native binaries or MinGW DLLs are unavailable, Modules 2–4 include compatible Python fallbacks while preserving native binary invocation when compiled.

```powershell
# 1. Create and activate isolated Python virtual environment
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# 2. Install backend & test dependencies
pip install -r backend\requirements.txt pytest

# 3. (Optional) Compile C++ engines if g++ is installed
backend\build_cpp.bat
```

---

## 3. Running Locally

### Option A: One-Click Windows Launch
Run `start_project.bat` from the project root (`Digital_Safety_Toolkit_Rebuilt\start_project.bat`).

### Option B: Manual / Cross-Platform Launch
```powershell
# Terminal 1: Start all 4 modules (5001-5004) and Central API Gateway (5000)
.\.venv\Scripts\python.exe backend\start_all.py

# Terminal 2: Serve Frontend over HTTP (8000)
.\.venv\Scripts\python.exe -m http.server 8000 --directory frontend
```

- **Frontend Preview:** `http://127.0.0.1:8000`
- **API Gateway Health:** `http://127.0.0.1:5000/api/health`

---

## 4. API Routes & Sample Payloads (Gateway `127.0.0.1:5000`)

| Route | Method | Sample Request JSON | Purpose |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | — | Checks Gateway & Modules `5001`–`5004` |
| `/api/recovery` | `POST` | `{"platform":"gmail","issue":"Forgot password"}` | Recovery Assistant (OpenAI → Gemini → Local) |
| `/api/analyze-link` | `POST` | `{"url":"example.com"}` | Passive URL & Safe Browsing analysis |
| `/api/institutions` | `GET` | — | Lists 44 Pakistani banks & mobile wallets |
| `/api/financial` | `POST` | `{"institution":"HBL","sender":"Unknown","message":"Share OTP now"}` | Financial SMS scam screening |
| `/api/assist` | `POST` | `{"problem":"Lost my CNIC","category":"lost_documents"}` | Safety Assistance & official Pakistani contacts |

---

## 5. External Provider Configuration

Copy `backend/.env.example` to `backend/.env` (or configure Railway Variables):

- **OpenAI API (Module 1):** Set `OPENAI_API_KEY` and `OPENAI_MODEL` (default `gpt-4o-mini`). OpenAI is tried first when enabled/configured, with sensitive digits/emails/OTPs redacted before calling external APIs; falls back to Gemini (`GEMINI_API_KEY`), then local rule-based guidance.
- **Google Safe Browsing API v4 (Module 2):** Set `GOOGLE_SAFE_BROWSING_API_KEY`. Only the submitted URL string is sent to `https://safebrowsing.googleapis.com/v4/threatMatches:find`. Safe Browsing API v4 is for **non-commercial/academic use only**; commercial deployments require **Google Web Risk API**.

---

## 6. Deployment (Vercel + Railway)

1. **Backend (Railway):** Set root directory to `backend`. `Procfile` runs `web: python start_all.py`, binding `gateway.py` to Railway's `$PORT` while running Modules 1–4 internally on `5001`–`5004`. Configure API keys and `ALLOWED_ORIGINS=https://dst-vercel-deploy.vercel.app` in Railway Variables.
2. **Frontend (Vercel):** Set publish root to `frontend` and update `API_BASE_URL` in `frontend/config.js` to your Railway Gateway HTTPS URL.

---

## 7. Running Automated Tests

```powershell
.\.venv\Scripts\python.exe -m pytest backend\tests\test_integrations_and_gateway.py -v
```
