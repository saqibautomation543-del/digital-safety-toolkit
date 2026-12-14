"use strict";

/* DIGITAL SAFETY TOOLKIT - ADVANCED MODULES & RICH SUBMODULES ENGINE */

(() => {
    const root = document.getElementById("module-root");
    if (!root) return;

    const moduleName = document.body.dataset.module;
    const DST = window.DST;
    const escapeHTML = DST ? DST.escapeHTML : (v => String(v ?? ""));

    let activeRequestToken = 0;
    let cachedInstitutions = [];

    const RECOVERY_SCENARIOS = {
        forgotten: {
            label: "Forgotten Access",
            romanUrdu: "Password bhool gaye hain? Sirf official recovery page kholein aur baar-baar ghalat guesses na lagayein.",
            sampleIssue: "I forgot my password and cannot sign in from my current device.",
            steps: [
                "Open only the platform's official recovery page—never search-engine sponsored recovery ads.",
                "Check which backup email or Pakistani mobile number is linked to receive recovery codes.",
                "Avoid rapid repeated login attempts that trigger temporary security lockouts."
            ]
        },
        takeover: {
            label: "Account Takeover",
            romanUrdu: "Account hack ho gaya hai? Pehle linked Gmail secure karein, active sessions logout karein, aur doston ko warn karein.",
            sampleIssue: "Someone changed my password and is sending suspicious messages from my account.",
            steps: [
                "Secure your primary recovery email (Gmail) first so the attacker cannot intercept reset links.",
                "Use the official compromised-account workflow (e.g. facebook.com/hacked) immediately.",
                "Revoke unfamiliar devices/sessions, rotate passwords, and warn contacts not to send money."
            ]
        },
        lost_phone: {
            label: "Lost Phone / SIM",
            romanUrdu: "Phone ya SIM gum ho gayi? Sab se pehle network franchise se SIM block karwayein, phir wallets secure karein.",
            sampleIssue: "I lost my phone and SIM card and need to protect my linked accounts and mobile wallets.",
            steps: [
                "Call your mobile network helpline immediately to block and reissue your SIM.",
                "Sign out your Google/Apple ID remotely via Find My Device from a trusted family computer.",
                "Call your bank, Easypaisa, or JazzCash official helpline to temporarily secure wallet access."
            ]
        }
    };

    const LINK_PRESETS = [
        { label: "Safe Domain (example.com)", url: "https://example.com" },
        { label: "Shortened Phishing Style", url: "http://bit.ly/verify-bank-login" },
        { label: "Raw IP Spoof Example", url: "http://192.168.1.10/jazzcash-pin-update" }
    ];

    const SCAM_CATEGORIES = {
        otp_theft: {
            label: "OTP / PIN Theft",
            romanUrdu: "Asli bank ya wallet kabhi call/SMS par OTP ya PIN nahi maangta.",
            institution: "JazzCash",
            sender: "Unknown",
            message: "Congratulations! To claim your JazzCash wallet bonus, share OTP and enter your PIN immediately."
        },
        kyc_freeze: {
            label: "Fake KYC / Freeze",
            romanUrdu: "Account block hone ki dhamki de kar link khulwana aam banking scam hai.",
            institution: "HBL",
            sender: "03001234567",
            message: "Urgent! Your bank account will be blocked within 24 hours. Verify now at http://example.com"
        },
        prize_ehsaas: {
            label: "Prize / Ehsaas Scam",
            romanUrdu: "Inam ya imdad ke naam par verification fee maangna 100% fraud hota hai.",
            institution: "Easypaisa",
            sender: "Unknown",
            message: "You won 50000 PKR prize! Send money immediately as an account verification fee to receive funds."
        },
        courier_fee: {
            label: "Courier / Tax Fee",
            romanUrdu: "Parcel ya tax clearance ke liye ajeeb link par payment ya card details mat dein.",
            institution: "UBL",
            sender: "Unknown",
            message: "Your parcel is held at customs. Pay immediately via http://bit.ly/parcel-fee to avoid return."
        }
    };

    const SAFETY_MATRIX = [
        {
            id: "immediate_danger",
            group: "Critical & Life Safety",
            title: "Immediate Danger",
            urgency: "Critical",
            romanUrdu: "Agar abhi jaani khatra ya medical emergency hai to foran 15 ya 1122 dial karein.",
            summary: "Active physical danger, medical crisis, fire, or urgent threat.",
            helplines: [{ label: "Call Police 15", tel: "15" }, { label: "Call Rescue 1122", tel: "1122" }],
            checklist: [
                "Move to a safe, well-lit public place if possible.",
                "Dial Police Emergency (15) or Rescue (1122) immediately.",
                "Share your live location with a trusted family member."
            ]
        },
        {
            id: "harassment_women_safety",
            group: "Critical & Life Safety",
            title: "Harassment / Women Safety",
            urgency: "High",
            romanUrdu: "Harassment ya blackmail ki surat mein 15 par call karke 2 dabayein (Virtual Women Police).",
            summary: "Stalking, online blackmail, threatening calls, or abuse.",
            helplines: [{ label: "Police 15 (Press 2)", tel: "15" }, { label: "NCCIA 1799", tel: "1799" }],
            checklist: [
                "Call 15 and press 2 for the Virtual Women Police Station (Punjab).",
                "Save original screenshots, profile URLs, and caller numbers.",
                "Report cyber harassment or non-consensual sharing to NCCIA (1799)."
            ]
        },
        {
            id: "financial_fraud",
            group: "Digital & Financial Crime",
            title: "Financial Fraud",
            urgency: "High",
            romanUrdu: "Account se ghalat transaction ho to fauran bank helpline par card/wallet block karwayein.",
            summary: "Unauthorized bank, Easypaisa, JazzCash, or card transfers.",
            helplines: [{ label: "NCCIA 1799", tel: "1799" }],
            checklist: [
                "Call your bank or wallet official helpline immediately to freeze access.",
                "Record Transaction ID, amount, exact time, and sender number.",
                "Submit cyber-fraud report to NCCIA (1799 / complaint.nccia.gov.pk)."
            ]
        },
        {
            id: "cybercrime",
            group: "Digital & Financial Crime",
            title: "Cybercrime",
            urgency: "High",
            romanUrdu: "Hacked accounts, fake IDs, ya phishing attacks ka evidence save karke NCCIA ko report karein.",
            summary: "Hacked accounts, impersonation profiles, phishing, or extortion.",
            helplines: [{ label: "NCCIA 1799", tel: "1799" }],
            checklist: [
                "Begin official account recovery and revoke unfamiliar sessions.",
                "Do not pay or negotiate with blackmailers—preserve all chat logs.",
                "File a complaint on complaint.nccia.gov.pk with your tracking timeline."
            ]
        },
        {
            id: "lost_documents",
            group: "Identity & Citizen Services",
            title: "Lost Documents",
            urgency: "Standard",
            romanUrdu: "CNIC ya passport gum hone par NADRA 1777 par maloomat lein aur report karwayein.",
            summary: "Misplaced CNIC, passport, or official identity cards.",
            helplines: [{ label: "NADRA 1777", tel: "1777" }],
            checklist: [
                "Call NADRA Helpline (1777) or visit nadra.gov.pk for CNIC reprint guidance.",
                "Register a lost-document police report where required to prevent misuse.",
                "Never send CNIC photos to unverified agents on WhatsApp."
            ]
        },
        {
            id: "police_complaint",
            group: "Identity & Citizen Services",
            title: "Police Complaint",
            urgency: "Standard",
            romanUrdu: "Non-emergency police complaint ke liye Punjab Police IGP helpline 1787 use karein.",
            summary: "Filing or escalating non-emergency police grievances.",
            helplines: [{ label: "IGP Complaint 1787", tel: "1787" }],
            checklist: [
                "Use 15 only for active emergencies; call 1787 for Punjab Police complaints.",
                "Prepare incident date, location, and factual evidence.",
                "Keep your complaint tracking number for follow-up."
            ]
        },
        {
            id: "government_services",
            group: "Identity & Citizen Services",
            title: "Government Services",
            urgency: "Standard",
            romanUrdu: "Sirf official .gov.pk portals aur Pakistan Citizen Portal par apni darkhwast dein.",
            summary: "Verified Pakistani public portals and citizen complaint channels.",
            helplines: [{ label: "NADRA 1777", tel: "1777" }],
            checklist: [
                "Check that government websites end with an official .gov.pk domain.",
                "Use Pakistan Citizen Portal (citizenportal.gov.pk) for grievances.",
                "Avoid paying middlemen outside official fee schedules."
            ]
        },
        {
            id: "general_safety",
            group: "Identity & Citizen Services",
            title: "General Safety",
            urgency: "Standard",
            romanUrdu: "Har account par 2FA lagayein aur kisi anjaan shakhs ko OTP ya PIN na dein.",
            summary: "Preventative digital hygiene and everyday online protection.",
            helplines: [{ label: "NCCIA 1799", tel: "1799" }],
            checklist: [
                "Use unique passwords and enable two-factor authentication everywhere.",
                "Never share OTPs, PINs, or verification codes over phone or SMS.",
                "Verify urgent money requests directly with family via voice call."
            ]
        }
    ];

    const DEFINITIONS = {
        recovery: {
            eyebrow: "MODULE 01 · ACCOUNT RECOVERY",
            title: "Recovery Assistant",
            intro: "Guided triage, readiness scoring, 2FA hardening, and official AI/rule-based recovery steps.",
            endpoint: "/api/recovery",
            submitText: "Get Recovery Guidance",
            disclaimer: "Guidance only—never directly accesses accounts. Never enter passwords, OTPs, PINs, or CNIC numbers."
        },
        link: {
            eyebrow: "MODULE 02 · 5-VECTOR URL INSPECTOR",
            title: "Link & Website Check",
            intro: "Inspect suspicious links or plain domains across 5 phishing vectors plus Google Safe Browsing.",
            endpoint: "/api/analyze-link",
            submitText: "Analyze Website",
            disclaimer: "Submitted links are analyzed passively and never opened. A LOW risk score is not a 100% safety guarantee."
        },
        financial: {
            eyebrow: "MODULE 03 · FINANCIAL SCAM RADAR",
            title: "Financial Scam Check",
            intro: "Screen SMS against 4 Pakistani scam categories and verify sender IDs across 44 institutions.",
            endpoint: "/api/financial",
            submitText: "Check Financial Message",
            disclaimer: "Sender IDs can be spoofed—matching is NOT proof of authenticity. Message text is never stored or logged."
        },
        safety: {
            eyebrow: "MODULE 04 · PUBLIC & EMERGENCY SAFETY",
            title: "Safety Assistance",
            intro: "Urgency-grouped 8-category safety matrix (English & Roman Urdu), evidence kit, and official helplines.",
            endpoint: "/api/assist",
            submitText: "Get Safety Guidance",
            disclaimer: "Guidance directory only. Dial 15 or 1122 immediately in physical emergencies."
        }
    };

    const def = DEFINITIONS[moduleName];
    if (!def) {
        root.textContent = "Unknown module page.";
        return;
    }

    function riskClass(level) {
        const norm = String(level || "").toUpperCase();
        if (norm === "LOW") return "risk-low";
        if (norm === "MEDIUM") return "risk-medium";
        if (norm === "HIGH") return "risk-high";
        if (norm === "CRITICAL") return "risk-critical";
        return "risk-medium";
    }

    function classifyInstitutionCategory(inst) {
        const text = `${inst.name || ""} ${inst.type || ""}`.toLowerCase();
        if (text.includes("wallet") || text.includes("microfinance") || text.includes("easypaisa") ||
            text.includes("jazzcash") || text.includes("sadapay") || text.includes("nayapay") || text.includes("konnect")) {
            return "wallets";
        }
        if (text.includes("islamic") || text.includes("meezan") || text.includes("al baraka") ||
            text.includes("bankislami") || text.includes("dubai islamic") || text.includes("mcb islamic")) {
            return "islamic";
        }
        return "commercial";
    }

    function inspectUrlClientVectors(rawUrl) {
        const normalized = rawUrl.includes("://") ? rawUrl : `https://${rawUrl}`;
        let parsed = null;
        try {
            parsed = new URL(normalized);
        } catch {
            parsed = null;
        }
        const host = parsed ? parsed.hostname.toLowerCase() : rawUrl.toLowerCase();
        const isHttps = parsed ? parsed.protocol === "https:" : false;
        const shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "rb.gy", "cutt.ly"];
        const isShortener = shorteners.includes(host);
        const isIp = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host);
        const lookalikeMatch = /(jazzc4sh|easypa1sa|faceb00k|gma1l|paypa1|verify-bank|bank-login|secure-update|pin-update)/i.test(rawUrl);

        return {
            host,
            isHttps,
            isShortener,
            isIp,
            lookalikeMatch
        };
    }

    function renderFormFields() {
        if (moduleName === "recovery") {
            return `
                <div class="field-group">
                    <label class="field-label" for="field-platform">Account Platform</label>
                    <select id="field-platform" name="platform" class="form-control" required>
                        <option value="">Select platform</option>
                        <optgroup label="Social &amp; Messaging">
                            <option value="facebook">Facebook</option>
                            <option value="whatsapp">WhatsApp</option>
                        </optgroup>
                        <optgroup label="Email">
                            <option value="gmail">Gmail / Google Account</option>
                        </optgroup>
                        <optgroup label="Banking &amp; Wallets">
                            <option value="easypaisa">Easypaisa</option>
                            <option value="jazzcash">JazzCash</option>
                            <option value="bank account">Bank Account / Card</option>
                        </optgroup>
                    </select>
                </div>
                <div class="field-group">
                    <label class="field-label" for="field-issue">Describe Your Issue (English or Roman Urdu)</label>
                    <textarea id="field-issue" name="issue" class="form-control" required
                        placeholder="Describe what happened (e.g., Mera account hack ho gaya ya password bhool gaya). Never enter passwords, OTPs, PINs, or CNIC numbers."></textarea>
                </div>
            `;
        }

        if (moduleName === "link") {
            return `
                <div class="field-group">
                    <label class="field-label" for="field-url">Website URL or Domain</label>
                    <input id="field-url" name="url" type="text" class="form-control" required
                        placeholder="https://example.com or example.com" autocomplete="off">
                </div>
                <div class="pill-tabs" aria-label="Test link presets">
                    ${LINK_PRESETS.map((p, i) => `
                        <button type="button" class="pill-btn" data-link-preset="${i}">${escapeHTML(p.label)}</button>
                    `).join("")}
                </div>
            `;
        }

        if (moduleName === "financial") {
            return `
                <div class="field-group">
                    <label class="field-label" for="field-institution">Financial Institution</label>
                    <select id="field-institution" name="institution" class="form-control" required>
                        <option value="">Loading institutions from Gateway...</option>
                    </select>
                    <div id="inst-load-status" class="field-error" style="color: #93c5fd;" aria-live="polite"></div>
                </div>
                <div class="field-group">
                    <label class="field-label" for="field-sender">Sender ID or Phone Number</label>
                    <input id="field-sender" name="sender" type="text" class="form-control" required
                        placeholder="e.g., 8558 or 03001234567" autocomplete="off">
                </div>
                <div class="field-group">
                    <label class="field-label" for="field-message">Suspicious SMS Text</label>
                    <textarea id="field-message" name="message" class="form-control" required
                        placeholder="Paste suspicious SMS after removing personal account numbers or OTPs."></textarea>
                </div>
            `;
        }

        if (moduleName === "safety") {
            const groups = ["Critical & Life Safety", "Digital & Financial Crime", "Identity & Citizen Services"];
            const optGroups = groups.map(grp => {
                const opts = SAFETY_MATRIX.filter(c => c.group === grp)
                    .map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.title)}</option>`).join("");
                return `<optgroup label="${escapeHTML(grp)}">${opts}</optgroup>`;
            }).join("");

            return `
                <div class="field-group">
                    <label class="field-label" for="field-category">Safety Category (Optional Helper)</label>
                    <select id="field-category" name="category" class="form-control">
                        <option value="">Auto-detect from description</option>
                        ${optGroups}
                    </select>
                </div>
                <div class="field-group">
                    <label class="field-label" for="field-problem">Describe Your Situation (English or Roman Urdu)</label>
                    <textarea id="field-problem" name="problem" class="form-control" required
                        placeholder="Describe your situation without sharing passwords, OTPs, or CNIC numbers."></textarea>
                </div>
            `;
        }

        return "";
    }

    function renderSubmodules() {
        if (moduleName === "recovery") {
            return `
                <section class="submodule-panel" aria-labelledby="triage-heading">
                    <h2 id="triage-heading">Recovery Readiness Scorer</h2>
                    <p class="panel-subtitle">Check which recovery options you still control to assess your recovery path.</p>
                    <div class="check-grid" id="readiness-checks">
                        <label class="check-item"><input type="checkbox" value="35"> SIM card / registered phone number still active</label>
                        <label class="check-item"><input type="checkbox" value="30"> Backup recovery email accessible</label>
                        <label class="check-item"><input type="checkbox" value="20"> Trusted previously logged-in device available</label>
                        <label class="check-item"><input type="checkbox" value="15"> Saved 2FA backup / recovery codes available</label>
                    </div>
                    <div class="meter-wrap">
                        <div class="meter-header">
                            <span>Recovery Readiness</span>
                            <span id="readiness-pct">0%</span>
                        </div>
                        <div class="meter-track"><div id="readiness-fill" class="meter-fill" style="width:0%"></div></div>
                        <p id="readiness-note" class="panel-subtitle" style="margin:8px 0 0;">Select available items above to evaluate readiness.</p>
                    </div>
                </section>

                <section class="submodule-panel" aria-labelledby="checklist-heading">
                    <h2 id="checklist-heading">Scenario Playbooks &amp; Hardening</h2>
                    <p class="panel-subtitle">Choose a scenario for bilingual steps and prefill your recovery request.</p>
                    <div class="pill-tabs" role="group" aria-label="Recovery scenarios">
                        ${Object.entries(RECOVERY_SCENARIOS).map(([key, item], idx) => `
                            <button type="button" class="pill-btn ${idx === 0 ? "active" : ""}"
                                data-checklist="${escapeHTML(key)}"
                                aria-pressed="${idx === 0 ? "true" : "false"}">
                                ${escapeHTML(item.label)}
                            </button>
                        `).join("")}
                    </div>
                    <div id="checklist-body"></div>
                </section>

                <section class="submodule-panel" aria-labelledby="official-rec-links">
                    <h2 id="official-rec-links">Verified Official Recovery Portals</h2>
                    <p class="panel-subtitle">Use only official platform portals—never trust third-party "account recovery agents".</p>
                    <div class="resource-cards">
                        <div class="resource-item"><strong>Facebook Hacked Recovery</strong><a href="https://www.facebook.com/hacked" target="_blank" rel="noopener noreferrer">facebook.com/hacked</a></div>
                        <div class="resource-item"><strong>Google / Gmail Recovery</strong><a href="https://accounts.google.com/signin/recovery" target="_blank" rel="noopener noreferrer">accounts.google.com/signin/recovery</a></div>
                        <div class="resource-item"><strong>WhatsApp Security FAQ</strong><a href="https://faq.whatsapp.com/" target="_blank" rel="noopener noreferrer">faq.whatsapp.com</a></div>
                        <div class="resource-item"><strong>Easypaisa &amp; JazzCash Official Support</strong><a href="https://easypaisa.com.pk/contact-us/" target="_blank" rel="noopener noreferrer">easypaisa.com.pk</a> · <a href="https://www.jazzcash.com.pk/contact-us/" target="_blank" rel="noopener noreferrer">jazzcash.com.pk</a></div>
                    </div>
                </section>
            `;
        }

        if (moduleName === "link") {
            return `
                <section class="submodule-panel" aria-labelledby="url-details-heading">
                    <h2 id="url-details-heading">5-Vector Phishing &amp; Risk Radar</h2>
                    <p class="panel-subtitle">Live structural breakdown + Google Safe Browsing status for submitted URLs.</p>
                    <div class="meter-wrap">
                        <div class="meter-header">
                            <span>Threat Score Gauge</span>
                            <span id="link-score-label">Awaiting URL</span>
                        </div>
                        <div class="meter-track"><div id="link-score-fill" class="meter-fill" style="width:0%"></div></div>
                    </div>
                    <div id="link-breakdown-body">
                        <div class="radar-grid">
                            <div class="radar-cell"><strong>1. Brand Spoof Check</strong>Checks lookalikes like jazzc4sh / faceb00k</div>
                            <div class="radar-cell"><strong>2. HTTPS Transport</strong>Detects unencrypted HTTP logins</div>
                            <div class="radar-cell"><strong>3. Shortener Check</strong>Flags hidden destinations (bit.ly, t.co)</div>
                            <div class="radar-cell"><strong>4. Raw IP / TLD Check</strong>Flags numeric IPs &amp; abused TLDs</div>
                        </div>
                        <p class="safety-hint">Submit any URL or click a preset on the left to inspect all 5 vectors safely.</p>
                    </div>
                </section>

                <section class="submodule-panel" aria-labelledby="spoof-guide-heading">
                    <h2 id="spoof-guide-heading">Official Pakistani Domains vs Lookalikes</h2>
                    <p class="panel-subtitle">Compare real official domains with common scammer impersonation tricks.</p>
                    <div class="radar-grid">
                        <div class="radar-cell"><strong>Official: jazzcash.com.pk</strong>Fake Trick: jazzc4sh-bonus.tk</div>
                        <div class="radar-cell"><strong>Official: easypaisa.com.pk</strong>Fake Trick: easypaisa-verify.xyz</div>
                        <div class="radar-cell"><strong>Official: nadra.gov.pk</strong>Fake Trick: nadra-card-fee.com</div>
                        <div class="radar-cell"><strong>Official: nccia.gov.pk</strong>Fake Trick: cyber-fine-pay.buzz</div>
                    </div>
                </section>
            `;
        }

        if (moduleName === "financial") {
            return `
                <section class="submodule-panel" aria-labelledby="scam-radar-heading">
                    <h2 id="scam-radar-heading">4-Category Scam Pattern Radar</h2>
                    <p class="panel-subtitle">Explore common Pakistani fraud patterns (Roman Urdu + English) and load a harmless sample.</p>
                    <div class="pill-tabs" role="group" aria-label="Scam categories">
                        ${Object.entries(SCAM_CATEGORIES).map(([key, item], idx) => `
                            <button type="button" class="pill-btn ${idx === 0 ? "active" : ""}"
                                data-scam-cat="${escapeHTML(key)}"
                                aria-pressed="${idx === 0 ? "true" : "false"}">
                                ${escapeHTML(item.label)}
                            </button>
                        `).join("")}
                    </div>
                    <div id="scam-cat-body"></div>
                    <div id="live-sms-flags" class="safety-hint" style="margin-top:10px;">Live Red-Flag Detector: Paste or load an SMS to see instant keyword alerts before submitting.</div>
                </section>

                <section class="submodule-panel" aria-labelledby="lookup-heading">
                    <h2 id="lookup-heading">44-Institution Sender Directory</h2>
                    <p class="panel-subtitle">Filter by institution category or search verified SMS sender IDs.</p>
                    <div class="pill-tabs" role="group" aria-label="Institution categories">
                        <button type="button" class="pill-btn active" data-inst-filter="all" aria-pressed="true">All</button>
                        <button type="button" class="pill-btn" data-inst-filter="commercial" aria-pressed="false">Commercial Banks</button>
                        <button type="button" class="pill-btn" data-inst-filter="wallets" aria-pressed="false">Digital Wallets</button>
                        <button type="button" class="pill-btn" data-inst-filter="islamic" aria-pressed="false">Islamic Banks</button>
                    </div>
                    <div class="field-group">
                        <label class="field-label" for="inst-search">Search Name or Sender ID</label>
                        <input id="inst-search" type="search" class="form-control" placeholder="Type HBL, JazzCash, Easypaisa, Meezan...">
                    </div>
                    <div id="inst-lookup-results" class="lookup-results">
                        <p class="panel-subtitle">Loading institution directory...</p>
                    </div>
                </section>
            `;
        }

        if (moduleName === "safety") {
            return `
                <section class="submodule-panel" aria-labelledby="finder-heading">
                    <h2 id="finder-heading">Dual-Language 8-Category Safety Matrix</h2>
                    <p class="panel-subtitle">Browse all 8 categories grouped by urgency with English + Roman Urdu checklists and official helplines.</p>
                    <div class="pill-tabs" role="group" aria-label="Safety categories">
                        ${SAFETY_MATRIX.map((cat, idx) => `
                            <button type="button" class="pill-btn ${idx === 0 ? "active" : ""}"
                                data-safety-cat="${escapeHTML(cat.id)}"
                                aria-pressed="${idx === 0 ? "true" : "false"}">
                                ${escapeHTML(cat.title)}
                            </button>
                        `).join("")}
                    </div>
                    <div id="safety-finder-body"></div>
                </section>

                <section class="submodule-panel" aria-labelledby="evidence-heading">
                    <h2 id="evidence-heading">Evidence Prep Kit &amp; Official Portals</h2>
                    <p class="panel-subtitle">Tick the items you have gathered before filing an official complaint.</p>
                    <div class="check-grid" id="evidence-checks">
                        <label class="check-item"><input type="checkbox" value="25"> Full screenshots showing URL, username, or caller ID</label>
                        <label class="check-item"><input type="checkbox" value="25"> Original SMS / chat text preserved (unmodified)</label>
                        <label class="check-item"><input type="checkbox" value="25"> Transaction IDs, amounts, and exact timestamps</label>
                        <label class="check-item"><input type="checkbox" value="25"> Short written timeline of what happened</label>
                    </div>
                    <div class="meter-wrap">
                        <div class="meter-header">
                            <span>Complaint Readiness</span>
                            <span id="evidence-pct">0%</span>
                        </div>
                        <div class="meter-track"><div id="evidence-fill" class="meter-fill risk-low" style="width:0%"></div></div>
                    </div>
                    <div class="helpline-row">
                        <a class="tel-pill" href="https://complaint.nccia.gov.pk/" target="_blank" rel="noopener noreferrer">NCCIA Portal</a>
                        <a class="tel-pill" href="https://vwps.psca.gop.pk/" target="_blank" rel="noopener noreferrer">Virtual Women Police</a>
                        <a class="tel-pill" href="https://sunwai.sbp.org.pk/" target="_blank" rel="noopener noreferrer">SBP Sunwai</a>
                        <a class="tel-pill" href="https://citizenportal.gov.pk/" target="_blank" rel="noopener noreferrer">Citizen Portal</a>
                    </div>
                </section>
            `;
        }

        return "";
    }

    root.innerHTML = `
        <header class="module-hero">
            <div>
                <span class="eyebrow">${escapeHTML(def.eyebrow)}</span>
                <h1>${escapeHTML(def.title)}</h1>
                <p>${escapeHTML(def.intro)}</p>
            </div>
            <a class="btn-ghost" href="../index.html">← All Modules</a>
        </header>

        <div class="module-grid">
            <div>
                <section class="solid-form-panel" aria-labelledby="form-heading">
                    <h2 id="form-heading">Submit Details</h2>
                    <p class="panel-subtitle">Complete the fields below to analyze via the Central API Gateway.</p>

                    <form id="module-form" novalidate>
                        ${renderFormFields()}
                        <div id="form-validation-msg" class="field-error" role="alert" aria-live="assertive"></div>
                        <button id="submit-btn" type="submit" class="btn-primary">${escapeHTML(def.submitText)} →</button>
                    </form>

                    <div class="safety-hint">
                        <strong>Safety Notice:</strong> ${escapeHTML(def.disclaimer)}
                    </div>
                </section>

                <div id="result-region" class="result-region" aria-live="polite"></div>
            </div>

            <aside class="submodule-stack" aria-label="Supporting tools and guidance">
                ${renderSubmodules()}
            </aside>
        </div>
    `;

    const form = document.getElementById("module-form");
    const submitBtn = document.getElementById("submit-btn");
    const valMsg = document.getElementById("form-validation-msg");
    const resultRegion = document.getElementById("result-region");

    function setValidationError(msg, invalidField) {
        valMsg.textContent = msg || "";
        form.querySelectorAll(".form-control").forEach(el => {
            el.setAttribute("aria-invalid", el === invalidField ? "true" : "false");
        });
        if (invalidField) invalidField.focus();
    }

    function showErrorResult(message, canRetry = true) {
        resultRegion.replaceChildren();
        const card = document.createElement("section");
        card.className = "result-card state-error";
        card.tabIndex = -1;

        const heading = document.createElement("h3");
        heading.textContent = "Request could not be completed";
        const body = document.createElement("p");
        body.textContent = message;
        card.append(heading, body);

        if (canRetry) {
            const retry = document.createElement("button");
            retry.type = "button";
            retry.className = "btn-ghost";
            retry.textContent = "Retry Request";
            retry.addEventListener("click", () => form.requestSubmit());
            card.appendChild(retry);
        }

        resultRegion.appendChild(card);
        card.focus();
    }

    function renderRecoveryResult(data) {
        const provider = data.provider || data.response_mode || "rule_based_fallback";
        const fallbackLabel = data.fallback_used ? "Fallback active" : "Primary provider";
        const steps = data.python_analysis?.recovery_steps || [];
        const resources = data.official_resources || {};

        const card = document.createElement("section");
        card.className = "result-card";
        card.tabIndex = -1;

        const meta = document.createElement("div");
        meta.className = "result-meta-row";
        meta.innerHTML = `
            <span class="risk-banner ${riskClass(data.final_risk)}">${escapeHTML(data.final_risk || "INFO")} RISK</span>
            <span class="meta-chip">Priority: ${escapeHTML(data.final_priority || "STANDARD")}</span>
            <span class="meta-chip">Provider: ${escapeHTML(provider)} (${escapeHTML(fallbackLabel)})</span>
        `;
        card.appendChild(meta);

        const guideSec = document.createElement("div");
        guideSec.className = "result-section";
        const guideTitle = document.createElement("h4");
        guideTitle.textContent = "Recovery Guidance";
        const guideText = document.createElement("p");
        guideText.style.whiteSpace = "pre-line";
        guideText.textContent = data.final_response || "";
        guideSec.append(guideTitle, guideText);
        card.appendChild(guideSec);

        if (steps.length) {
            const stepSec = document.createElement("div");
            stepSec.className = "result-section";
            const stTitle = document.createElement("h4");
            stTitle.textContent = "Numbered Checklist";
            const ol = document.createElement("ol");
            ol.className = "result-list";
            steps.forEach(s => {
                const li = document.createElement("li");
                li.textContent = s;
                ol.appendChild(li);
            });
            stepSec.append(stTitle, ol);
            card.appendChild(stepSec);
        }

        const resSec = document.createElement("div");
        resSec.className = "result-section";
        const rTitle = document.createElement("h4");
        rTitle.textContent = "Official Recovery & Reporting Channels";
        const rWrap = document.createElement("div");
        rWrap.className = "resource-cards";

        const acct = resources.account || {};
        if (acct.recovery || acct.help) {
            const box = document.createElement("div");
            box.className = "resource-item";
            const strong = document.createElement("strong");
            strong.textContent = acct.name || "Official Account Channel";
            box.appendChild(strong);
            if (acct.recovery) {
                const a = document.createElement("a");
                a.href = acct.recovery;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = `Official Recovery: ${acct.recovery}`;
                box.appendChild(a);
            }
            rWrap.appendChild(box);
        }

        const cc = resources.cybercrime_reporting || {};
        if (cc.nccia_portal) {
            const box = document.createElement("div");
            box.className = "resource-item";
            box.innerHTML = `<strong>${escapeHTML(cc.primary_agency || "NCCIA")} (Helpline: ${escapeHTML(cc.nccia_helpline || "1799")})</strong>`;
            const a = document.createElement("a");
            a.href = cc.nccia_portal;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = `Report Cybercrime: ${cc.nccia_portal}`;
            box.appendChild(a);
            rWrap.appendChild(box);
        }

        resSec.append(rTitle, rWrap);
        card.appendChild(resSec);
        return card;
    }

    function renderLinkResult(data) {
        const analysis = data.analysis || {};
        const sb = analysis.safe_browsing || {};
        const findings = analysis.findings || [];
        const vec = inspectUrlClientVectors(analysis.normalized_url || analysis.url || "");
        const score = Number(analysis.risk_score ?? 0);

        const card = document.createElement("section");
        card.className = "result-card";
        card.tabIndex = -1;

        const sbLabel = sb.status === "known_threat"
            ? "Safe Browsing: Known Threat Match"
            : sb.status === "no_known_match"
                ? "Safe Browsing: No Known Match"
                : "Safe Browsing: Unavailable (Local Checks Only)";

        const meta = document.createElement("div");
        meta.className = "result-meta-row";
        meta.innerHTML = `
            <span class="risk-banner ${riskClass(analysis.risk_level)}">${escapeHTML(analysis.risk_level || "UNKNOWN")} RISK</span>
            <span class="meta-chip">Score: ${escapeHTML(score)} / 100</span>
            <span class="meta-chip">${escapeHTML(sbLabel)}</span>
        `;
        card.appendChild(meta);

        const urlSec = document.createElement("div");
        urlSec.className = "result-section";
        urlSec.innerHTML = `<h4>Analyzed URL (Plain Text — Not Opened)</h4>`;
        const urlBox = document.createElement("div");
        urlBox.className = "plain-url-box";
        urlBox.textContent = analysis.normalized_url || analysis.url || "";
        urlSec.appendChild(urlBox);
        card.appendChild(urlSec);

        const findSec = document.createElement("div");
        findSec.className = "result-section";
        findSec.innerHTML = `<h4>Local &amp; Reputation Findings</h4>`;
        const ul = document.createElement("ul");
        ul.className = "result-list";
        (findings.length ? findings : ["No specific warning signs listed."]).forEach(f => {
            const li = document.createElement("li");
            li.textContent = f;
            ul.appendChild(li);
        });
        findSec.appendChild(ul);
        card.appendChild(findSec);

        const recSec = document.createElement("div");
        recSec.className = "result-section";
        const h4 = document.createElement("h4");
        h4.textContent = "Recommended Action & Scope";
        const p = document.createElement("p");
        p.textContent = `${analysis.recommendation || ""} Note: A LOW risk score reflects only the passive checks performed and is not a 100% safety guarantee.`;
        recSec.append(h4, p);
        card.appendChild(recSec);

        const scoreLabel = document.getElementById("link-score-label");
        const scoreFill = document.getElementById("link-score-fill");
        if (scoreLabel && scoreFill) {
            scoreLabel.textContent = `${score} / 100 (${analysis.risk_level || "INFO"})`;
            scoreFill.style.width = `${Math.min(100, Math.max(6, score))}%`;
            scoreFill.className = `meter-fill ${score >= 50 ? "risk-high" : score < 25 ? "risk-low" : ""}`;
        }

        const detailTarget = document.getElementById("link-breakdown-body");
        if (detailTarget) {
            detailTarget.innerHTML = `
                <div class="radar-grid">
                    <div class="radar-cell"><strong>Normalized Domain</strong>${escapeHTML(analysis.domain || vec.host)}</div>
                    <div class="radar-cell"><strong>HTTPS Encryption</strong>${analysis.https ? "Yes (HTTPS)" : "No (Unencrypted HTTP)"}</div>
                    <div class="radar-cell"><strong>Shortener / Raw IP</strong>${vec.isShortener ? "Link Shortener" : (analysis.ip_address || vec.isIp) ? "Raw IP Host" : "Standard Domain"}</div>
                    <div class="radar-cell"><strong>Brand Lookalike</strong>${vec.lookalikeMatch || analysis.suspicious_keywords ? "Suspicious Keywords Flagged" : "No Lookalike Pattern"}</div>
                </div>
                <ul class="result-list">
                    <li><strong>Engine Used:</strong> ${escapeHTML(analysis.engine || "C++ / Local Analyzer")}</li>
                    <li><strong>External Lookup:</strong> ${escapeHTML(sbLabel)} (${escapeHTML(sb.data_sent || "Submitted URL only")})</li>
                </ul>
            `;
        }

        return card;
    }

    function renderFinancialResult(data) {
        const card = document.createElement("section");
        card.className = "result-card";
        card.tabIndex = -1;

        const meta = document.createElement("div");
        meta.className = "result-meta-row";
        meta.innerHTML = `
            <span class="risk-banner ${riskClass(data.risk_level)}">${escapeHTML(data.risk_level || "UNKNOWN")} RISK</span>
            <span class="meta-chip">Score: ${escapeHTML(data.risk_score ?? 0)} / 100</span>
            <span class="meta-chip">Sender Check: ${escapeHTML(data.sender_status || "UNVERIFIED")}</span>
        `;
        card.appendChild(meta);

        const detSec = document.createElement("div");
        detSec.className = "result-section";
        detSec.innerHTML = `
            <h4>Assessment Details</h4>
            <ul class="result-list">
                <li><strong>Matched Institution:</strong> ${escapeHTML(data.institution || "Not matched")}</li>
                <li><strong>Sender Reference Count:</strong> ${escapeHTML(data.database_sender_references ?? 0)} known sender IDs/numbers checked</li>
                <li><strong>Recommended Action:</strong> ${escapeHTML(data.recommendation || "")}</li>
            </ul>
        `;
        card.appendChild(detSec);

        const warnSec = document.createElement("div");
        warnSec.className = "safety-hint";
        warnSec.textContent = data.warning || "Sender ID matching helps verification, but scammers can spoof sender names. Verify directly through your institution's official app or helpline.";
        card.appendChild(warnSec);
        return card;
    }

    function renderSafetyResult(data) {
        const card = document.createElement("section");
        card.className = "result-card";
        card.tabIndex = -1;

        const meta = document.createElement("div");
        meta.className = "result-meta-row";
        meta.innerHTML = `
            <span class="risk-banner ${data.urgency === "high" ? "risk-high" : "risk-medium"}">URGENCY: ${escapeHTML(String(data.urgency || "normal").toUpperCase())}</span>
            <span class="meta-chip">Category: ${escapeHTML(data.category_title || data.category || "General Safety")}</span>
        `;
        card.appendChild(meta);

        const sumSec = document.createElement("div");
        sumSec.className = "result-section";
        const sumH = document.createElement("h4");
        sumH.textContent = "Summary";
        const sumP = document.createElement("p");
        sumP.textContent = data.summary || "";
        sumSec.append(sumH, sumP);
        card.appendChild(sumSec);

        const steps = data.recommended_steps || [];
        if (steps.length) {
            const stepSec = document.createElement("div");
            stepSec.className = "result-section";
            stepSec.innerHTML = "<h4>Recommended Steps</h4>";
            const ol = document.createElement("ol");
            ol.className = "result-list";
            steps.forEach(s => {
                const li = document.createElement("li");
                li.textContent = s;
                ol.appendChild(li);
            });
            stepSec.appendChild(ol);
            card.appendChild(stepSec);
        }

        const resources = data.official_resources || [];
        if (resources.length) {
            const resSec = document.createElement("div");
            resSec.className = "result-section";
            resSec.innerHTML = "<h4>Official Pakistani Resources</h4>";
            const wrap = document.createElement("div");
            wrap.className = "resource-cards";
            resources.forEach(r => {
                const item = document.createElement("div");
                item.className = "resource-item";
                const strong = document.createElement("strong");
                strong.textContent = `${r.name || "Official Service"}${r.phone ? ` — Helpline: ${r.phone}` : ""}`;
                const desc = document.createElement("p");
                desc.textContent = r.description || "";
                item.append(strong, desc);
                if (r.website) {
                    const a = document.createElement("a");
                    a.href = r.website;
                    a.target = "_blank";
                    a.rel = "noopener noreferrer";
                    a.textContent = r.website;
                    item.appendChild(a);
                }
                wrap.appendChild(item);
            });
            resSec.appendChild(wrap);
            card.appendChild(resSec);
        }

        return card;
    }

    function initRecoverySubmodules() {
        const checks = document.querySelectorAll("#readiness-checks input[type='checkbox']");
        const pctEl = document.getElementById("readiness-pct");
        const fillEl = document.getElementById("readiness-fill");
        const noteEl = document.getElementById("readiness-note");

        function updateReadiness() {
            let total = 0;
            checks.forEach(cb => {
                if (cb.checked) total += Number(cb.value || 0);
            });
            if (pctEl) pctEl.textContent = `${total}%`;
            if (fillEl) {
                fillEl.style.width = `${total}%`;
                fillEl.className = `meter-fill ${total >= 65 ? "risk-low" : total < 35 ? "risk-high" : ""}`;
            }
            if (noteEl) {
                noteEl.textContent = total >= 65
                    ? "Strong recovery readiness! Use the platform's official recovery flow right away."
                    : total >= 30
                        ? "Moderate readiness. Recover your primary email or SIM first before resetting passwords."
                        : "Low readiness. Block your SIM via carrier and report unauthorized access to NCCIA (1799).";
            }
        }
        checks.forEach(cb => cb.addEventListener("change", updateReadiness));

        const body = document.getElementById("checklist-body");
        if (!body) return;

        function showScenario(key) {
            const item = RECOVERY_SCENARIOS[key];
            if (!item) return;

            body.innerHTML = `
                <p class="safety-hint" style="margin-top:0;"><strong>Roman Urdu Tip:</strong> ${escapeHTML(item.romanUrdu)}</p>
                <ol class="result-list">
                    ${item.steps.map(s => `<li>${escapeHTML(s)}</li>`).join("")}
                </ol>
                <button type="button" id="use-recovery-template" class="btn-ghost" style="margin-top: 12px;">
                    Use Scenario in Form
                </button>
            `;
            document.getElementById("use-recovery-template")?.addEventListener("click", () => {
                const issueEl = document.getElementById("field-issue");
                if (issueEl) {
                    issueEl.value = item.sampleIssue;
                    issueEl.focus();
                }
            });
        }

        document.querySelectorAll("[data-checklist]").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll("[data-checklist]").forEach(b => {
                    const active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-pressed", String(active));
                });
                showScenario(btn.dataset.checklist);
            });
        });
        showScenario("forgotten");
    }

    function initLinkPresets() {
        document.querySelectorAll("[data-link-preset]").forEach(btn => {
            btn.addEventListener("click", () => {
                const preset = LINK_PRESETS[Number(btn.dataset.linkPreset)];
                const urlInput = document.getElementById("field-url");
                if (preset && urlInput) {
                    urlInput.value = preset.url;
                    urlInput.focus();
                }
            });
        });
    }

    async function initFinancialSubmodules() {
        const select = document.getElementById("field-institution");
        const statusEl = document.getElementById("inst-load-status");
        const searchInput = document.getElementById("inst-search");
        const lookupBox = document.getElementById("inst-lookup-results");
        const scamBody = document.getElementById("scam-cat-body");
        const liveFlagsBox = document.getElementById("live-sms-flags");
        const msgInput = document.getElementById("field-message");
        let currentCatFilter = "all";

        function updateLiveSmsFlags(text) {
            if (!liveFlagsBox) return;
            const lower = String(text || "").toLowerCase();
            if (!lower.trim()) {
                liveFlagsBox.textContent = "Live Red-Flag Detector: Paste or load an SMS to see instant keyword alerts before submitting.";
                return;
            }
            const triggers = ["otp", "pin", "password", "urgent", "immediately", "blocked", "suspended", "verify now", "send money", "verification fee", "http://", "https://", "bit.ly"];
            const found = triggers.filter(t => lower.includes(t));
            liveFlagsBox.textContent = found.length
                ? `Live Red-Flag Alert (${found.length}): Detected suspicious terms -> ${found.join(", ")}. Never share OTP/PIN or click unverified links.`
                : "Live Red-Flag Detector: No common scam keywords spotted locally; click Check Financial Message for full Gateway scan.";
        }

        if (msgInput) {
            msgInput.addEventListener("input", () => updateLiveSmsFlags(msgInput.value));
        }

        function renderScamCategory(key) {
            const item = SCAM_CATEGORIES[key];
            if (!item || !scamBody) return;
            scamBody.innerHTML = `
                <p class="safety-hint" style="margin-top:0;"><strong>Roman Urdu Tip:</strong> ${escapeHTML(item.romanUrdu)}</p>
                <div class="sample-card">
                    <strong>Harmless Sample (${escapeHTML(item.institution)})</strong>
                    <p>${escapeHTML(item.message)}</p>
                    <button type="button" id="load-scam-sample" class="btn-ghost">Load Sample in Form</button>
                </div>
            `;
            document.getElementById("load-scam-sample")?.addEventListener("click", () => {
                const instSelect = document.getElementById("field-institution");
                const senderEl = document.getElementById("field-sender");
                const msgEl = document.getElementById("field-message");
                if (instSelect) {
                    const opt = Array.from(instSelect.options).find(o =>
                        o.value.toLowerCase().includes(item.institution.toLowerCase())
                    );
                    if (opt) instSelect.value = opt.value;
                }
                if (senderEl) senderEl.value = item.sender;
                if (msgEl) {
                    msgEl.value = item.message;
                    updateLiveSmsFlags(item.message);
                    msgEl.focus();
                }
            });
        }

        document.querySelectorAll("[data-scam-cat]").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll("[data-scam-cat]").forEach(b => {
                    const active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-pressed", String(active));
                });
                renderScamCategory(btn.dataset.scamCat);
            });
        });
        renderScamCategory("otp_theft");

        function renderLookup(query = "") {
            if (!lookupBox) return;
            const q = query.trim().toLowerCase();
            const matches = cachedInstitutions.filter(inst => {
                if (currentCatFilter !== "all" && classifyInstitutionCategory(inst) !== currentCatFilter) {
                    return false;
                }
                if (!q) return true;
                const name = String(inst.name || "").toLowerCase();
                const ids = (inst.sms_sender_ids || []).join(" ").toLowerCase();
                const nums = (inst.sms_sender_numbers || []).join(" ").toLowerCase();
                return name.includes(q) || ids.includes(q) || nums.includes(q);
            }).slice(0, 12);

            if (!matches.length) {
                lookupBox.innerHTML = `<p class="panel-subtitle">No matching institution found in this category.</p>`;
                return;
            }

            lookupBox.replaceChildren();
            matches.forEach(inst => {
                const card = document.createElement("div");
                card.className = "sample-card";
                const title = document.createElement("strong");
                title.textContent = inst.name;
                const senders = [...(inst.sms_sender_ids || []), ...(inst.sms_sender_numbers || [])];
                const info = document.createElement("p");
                info.textContent = senders.length
                    ? `Listed sender IDs/numbers: ${senders.join(", ")}`
                    : "No SMS sender IDs listed in local directory.";
                card.append(title, info);
                lookupBox.appendChild(card);
            });
        }

        document.querySelectorAll("[data-inst-filter]").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll("[data-inst-filter]").forEach(b => {
                    const active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-pressed", String(active));
                });
                currentCatFilter = btn.dataset.instFilter || "all";
                renderLookup(searchInput ? searchInput.value : "");
            });
        });

        async function loadInstitutions() {
            if (!select) return;
            statusEl.textContent = "Loading official institutions...";
            try {
                const data = await DST.call("/api/institutions", {}, {
                    method: "GET",
                    cancelPrevious: false,
                    timeout: 8000
                });
                cachedInstitutions = Array.isArray(data.institutions) ? data.institutions : [];
                select.replaceChildren();

                const placeholder = document.createElement("option");
                placeholder.value = "";
                placeholder.textContent = `Choose an institution (${cachedInstitutions.length} loaded)`;
                select.appendChild(placeholder);

                cachedInstitutions.forEach(inst => {
                    const opt = document.createElement("option");
                    opt.value = inst.name;
                    opt.textContent = inst.name;
                    select.appendChild(opt);
                });

                const otherOpt = document.createElement("option");
                otherOpt.value = "Other";
                otherOpt.textContent = "Other / Unlisted Institution";
                select.appendChild(otherOpt);

                statusEl.textContent = "";
                renderLookup("");
            } catch {
                select.replaceChildren();
                const fallbackOpts = ["", "Habib Bank Limited (HBL)", "United Bank Limited (UBL)", "Easypaisa", "JazzCash", "National Bank of Pakistan", "Other"];
                fallbackOpts.forEach((name, idx) => {
                    const opt = document.createElement("option");
                    opt.value = name;
                    opt.textContent = idx === 0 ? "Choose an institution (offline fallback list)" : name;
                    select.appendChild(opt);
                });

                statusEl.innerHTML = `Could not load full institution list from Gateway. `;
                const retryBtn = document.createElement("button");
                retryBtn.type = "button";
                retryBtn.className = "btn-ghost";
                retryBtn.textContent = "Retry";
                retryBtn.addEventListener("click", loadInstitutions);
                statusEl.appendChild(retryBtn);

                if (lookupBox) {
                    lookupBox.innerHTML = `<p class="panel-subtitle">Institution lookup requires a live Gateway connection.</p>`;
                }
            }
        }

        if (searchInput) {
            searchInput.addEventListener("input", () => renderLookup(searchInput.value));
        }

        await loadInstitutions();
    }

    function initSafetySubmodules() {
        const body = document.getElementById("safety-finder-body");
        if (body) {
            function renderCategory(id) {
                const cat = SAFETY_MATRIX.find(c => c.id === id) || SAFETY_MATRIX[0];
                body.innerHTML = `
                    <div class="result-meta-row">
                        <span class="meta-chip">${escapeHTML(cat.group)}</span>
                        <span class="meta-chip">Urgency: ${escapeHTML(cat.urgency)}</span>
                    </div>
                    <p class="safety-hint" style="margin-top:0;"><strong>Roman Urdu:</strong> ${escapeHTML(cat.romanUrdu)}</p>
                    <p class="panel-subtitle">${escapeHTML(cat.summary)}</p>
                    <ol class="result-list">
                        ${cat.checklist.map(step => `<li>${escapeHTML(step)}</li>`).join("")}
                    </ol>
                    <div class="helpline-row">
                        ${cat.helplines.map(h => `<a class="tel-pill" href="tel:${escapeHTML(h.tel)}">📞 ${escapeHTML(h.label)}</a>`).join("")}
                    </div>
                    <button type="button" id="apply-safety-cat" class="btn-ghost" style="margin-top: 12px;">
                        Select "${escapeHTML(cat.title)}" in Form
                    </button>
                `;
                document.getElementById("apply-safety-cat")?.addEventListener("click", () => {
                    const selectEl = document.getElementById("field-category");
                    const probEl = document.getElementById("field-problem");
                    if (selectEl) selectEl.value = cat.id;
                    if (probEl) {
                        if (!probEl.value.trim()) {
                            probEl.value = `Need guidance regarding ${cat.title.toLowerCase()}.`;
                        }
                        probEl.focus();
                    }
                });
            }

            document.querySelectorAll("[data-safety-cat]").forEach(btn => {
                btn.addEventListener("click", () => {
                    document.querySelectorAll("[data-safety-cat]").forEach(b => {
                        const active = b === btn;
                        b.classList.toggle("active", active);
                        b.setAttribute("aria-pressed", String(active));
                    });
                    renderCategory(btn.dataset.safetyCat);
                });
            });
            renderCategory(SAFETY_MATRIX[0].id);
        }

        const evChecks = document.querySelectorAll("#evidence-checks input[type='checkbox']");
        const evPct = document.getElementById("evidence-pct");
        const evFill = document.getElementById("evidence-fill");
        evChecks.forEach(cb => cb.addEventListener("change", () => {
            let total = 0;
            evChecks.forEach(c => { if (c.checked) total += Number(c.value || 0); });
            if (evPct) evPct.textContent = `${total}%`;
            if (evFill) evFill.style.width = `${total}%`;
        }));
    }

    if (moduleName === "recovery") initRecoverySubmodules();
    if (moduleName === "link") initLinkPresets();
    if (moduleName === "financial") initFinancialSubmodules();
    if (moduleName === "safety") initSafetySubmodules();

    form.addEventListener("submit", async event => {
        event.preventDefault();
        setValidationError("", null);

        const payload = {};
        const formData = new FormData(form);

        for (const [k, v] of formData.entries()) {
            payload[k] = String(v || "").trim();
        }

        if (moduleName === "recovery") {
            if (!payload.platform) {
                setValidationError("Please choose an account platform.", document.getElementById("field-platform"));
                return;
            }
            if (!payload.issue) {
                setValidationError("Please briefly describe your account issue.", document.getElementById("field-issue"));
                return;
            }
        } else if (moduleName === "link") {
            if (!payload.url || !payload.url.includes(".")) {
                setValidationError("Enter a valid website URL or domain (e.g., https://example.com or example.com).", document.getElementById("field-url"));
                return;
            }
            if (!/^https?:\/\//i.test(payload.url)) {
                payload.url = `https://${payload.url}`;
            }
        } else if (moduleName === "financial") {
            if (!payload.institution) {
                setValidationError("Please select a financial institution.", document.getElementById("field-institution"));
                return;
            }
            if (!payload.sender) {
                setValidationError("Please enter the SMS sender name or number.", document.getElementById("field-sender"));
                return;
            }
            if (!payload.message) {
                setValidationError("Please paste the suspicious SMS message.", document.getElementById("field-message"));
                return;
            }
        } else if (moduleName === "safety") {
            if (!payload.problem && !payload.category) {
                setValidationError("Please describe your safety concern or choose a category.", document.getElementById("field-problem"));
                return;
            }
            if (!payload.category) {
                delete payload.category;
            }
        }

        const myToken = ++activeRequestToken;
        submitBtn.disabled = true;
        submitBtn.textContent = "Analyzing...";

        resultRegion.innerHTML = `
            <div class="result-card state-loading" role="status">
                <span>Analyzing request securely via Central API Gateway...</span>
            </div>
        `;

        try {
            const response = await DST.call(def.endpoint, payload, { method: "POST" });
            if (myToken !== activeRequestToken) return;

            let card;
            if (moduleName === "recovery") card = renderRecoveryResult(response);
            else if (moduleName === "link") card = renderLinkResult(response);
            else if (moduleName === "financial") card = renderFinancialResult(response);
            else card = renderSafetyResult(response);

            resultRegion.replaceChildren(card);
            card.focus();
        } catch (error) {
            if (myToken !== activeRequestToken || error.isAbort) return;
            showErrorResult(error.message || "Unexpected backend error.");
        } finally {
            if (myToken === activeRequestToken) {
                submitBtn.disabled = false;
                submitBtn.textContent = `${def.submitText} →`;
            }
        }
    });
})();
