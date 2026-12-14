"use strict";

/* DIGITAL SAFETY TOOLKIT - CORE CONTROLLER & ROMAN URDU CHATBOT */

(() => {
    const config = window.APP_CONFIG || {};
    let activeController = null;

    function getBaseUrl() {
        return String(config.API_BASE_URL || "").replace(/\/$/, "");
    }

    window.DST = {
        escapeHTML(value) {
            return String(value ?? "").replace(/[&<>"']/g, ch => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[ch]);
        },

        async call(endpoint, payload = {}, options = {}) {
            const baseUrl = getBaseUrl();
            if (!baseUrl) {
                throw new Error("Backend gateway configuration is missing.");
            }

            const method = String(options.method || "POST").toUpperCase();
            const cancelPrevious = options.cancelPrevious !== false;

            if (cancelPrevious && activeController) {
                activeController.abort();
            }

            const controller = new AbortController();
            if (cancelPrevious) {
                activeController = controller;
            }

            const timeout = Number(options.timeout || config.API_TIMEOUT) || 30000;
            const timer = setTimeout(() => controller.abort(), timeout);

            try {
                const fetchOptions = {
                    method,
                    headers: { Accept: "application/json" },
                    signal: controller.signal
                };

                if (method !== "GET" && method !== "HEAD") {
                    fetchOptions.headers["Content-Type"] = "application/json";
                    fetchOptions.body = JSON.stringify(payload);
                }

                const response = await fetch(`${baseUrl}${endpoint}`, fetchOptions);
                const result = await response.json().catch(() => ({}));

                if (!response.ok || result.success === false || result.status === "error") {
                    throw new Error(
                        result.message || result.error || `Server error (${response.status})`
                    );
                }

                return result;
            } catch (error) {
                if (error.name === "AbortError") {
                    const timeoutErr = new Error("Request timed out or was superseded. Please try again.");
                    timeoutErr.isAbort = true;
                    throw timeoutErr;
                }
                if (error instanceof TypeError) {
                    throw new Error("Cannot connect to the API Gateway. Verify the backend services are running.");
                }
                throw error;
            } finally {
                clearTimeout(timer);
                if (cancelPrevious && activeController === controller) {
                    activeController = null;
                }
            }
        }
    };

    function initSidebarNav() {
        const toggleBtn = document.getElementById("sidebar-toggle-btn") || document.getElementById("mobile-menu-btn");
        if (!toggleBtn) return;

        const inPages = window.location.pathname.includes("/pages/");
        const prefix = inPages ? "../" : "";
        const currentFile = window.location.pathname.split("/").pop() || "index.html";

        const navItems = [
            { num: "00", label: "Home Overview", href: `${prefix}index.html`, match: "index.html" },
            { num: "01", label: "Recovery Assistant", href: `${prefix}pages/recovery.html`, match: "recovery.html" },
            { num: "02", label: "Link & Website Check", href: `${prefix}pages/link.html`, match: "link.html" },
            { num: "03", label: "Financial Scam Check", href: `${prefix}pages/financial.html`, match: "financial.html" },
            { num: "04", label: "Safety Assistance", href: `${prefix}pages/safety.html`, match: "safety.html" }
        ];

        const backdrop = document.createElement("div");
        backdrop.id = "sidebar-backdrop";
        backdrop.className = "sidebar-backdrop";

        const sidebar = document.createElement("aside");
        sidebar.id = "left-sidebar";
        sidebar.className = "left-sidebar";
        sidebar.setAttribute("aria-label", "Sidebar navigation");
        sidebar.setAttribute("aria-hidden", "true");

        const head = document.createElement("div");
        head.className = "sidebar-head";

        const brandWrap = document.createElement("div");
        brandWrap.className = "brand";
        brandWrap.innerHTML = `
            <span class="brand-logo-wrap">
                <img class="brand-logo-img" src="${prefix}assets/ds-logo.jpg" alt="DS Logo">
            </span>
            <span class="brand-text">
                <strong>Digital Safety</strong>
                <small>Menu &amp; Tools</small>
            </span>
        `;

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "sidebar-close-btn";
        closeBtn.setAttribute("aria-label", "Close sidebar");
        closeBtn.textContent = "✕";

        head.append(brandWrap, closeBtn);

        const navLabel = document.createElement("div");
        navLabel.className = "sidebar-section-label";
        navLabel.textContent = "Modules & Pages";

        const navList = document.createElement("nav");
        navList.className = "sidebar-nav-list";
        navList.setAttribute("aria-label", "Sidebar modules");

        navItems.forEach(item => {
            const a = document.createElement("a");
            a.className = "sidebar-link";
            a.href = item.href;
            if (currentFile === item.match || (currentFile === "" && item.match === "index.html")) {
                a.setAttribute("aria-current", "page");
            }
            const num = document.createElement("span");
            num.className = "sidebar-link-num";
            num.textContent = item.num;
            const txt = document.createElement("span");
            txt.textContent = item.label;
            a.append(num, txt);
            navList.appendChild(a);
        });

        const footerBox = document.createElement("div");
        footerBox.className = "sidebar-footer-box";

        const tourBtn = document.createElement("button");
        tourBtn.type = "button";
        tourBtn.className = "btn-primary";
        tourBtn.style.width = "100%";
        tourBtn.textContent = "Guided Tour / Help";
        tourBtn.addEventListener("click", () => {
            closeSidebar();
            document.getElementById("tour-trigger")?.click();
        });

        const emInfo = document.createElement("div");
        emInfo.className = "sidebar-section-label";
        emInfo.textContent = "Emergency: Police 15 · NCCIA 1799";

        footerBox.append(tourBtn, emInfo);
        sidebar.append(head, navLabel, navList, footerBox);
        document.body.append(backdrop, sidebar);

        function openSidebar() {
            sidebar.classList.add("open");
            backdrop.classList.add("open");
            sidebar.setAttribute("aria-hidden", "false");
            toggleBtn.setAttribute("aria-expanded", "true");
            closeBtn.focus();
        }

        function closeSidebar() {
            sidebar.classList.remove("open");
            backdrop.classList.remove("open");
            sidebar.setAttribute("aria-hidden", "true");
            toggleBtn.setAttribute("aria-expanded", "false");
        }

        toggleBtn.addEventListener("click", () => {
            if (sidebar.classList.contains("open")) closeSidebar();
            else openSidebar();
        });
        closeBtn.addEventListener("click", closeSidebar);
        backdrop.addEventListener("click", closeSidebar);
        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && sidebar.classList.contains("open")) {
                closeSidebar();
                toggleBtn.focus();
            }
        });
    }

    async function checkGatewayHealth() {
        const dot = document.getElementById("gateway-dot");
        const statusText = document.getElementById("gateway-status-text");
        const pillsWrap = document.getElementById("module-status-pills");
        if (!dot || !statusText || !pillsWrap) return;

        dot.className = "status-dot";
        statusText.textContent = "Checking gateway and module status...";

        const moduleLabels = [
            ["recovery", "Recovery"],
            ["link", "Link Check"],
            ["financial", "Financial"],
            ["safety", "Safety"]
        ];

        try {
            const data = await window.DST.call("/api/health", {}, {
                method: "GET",
                cancelPrevious: false,
                timeout: 8000
            });

            const mods = data.modules || {};
            const allOk = Boolean(data.all_modules_connected);
            const anyOk = Object.values(mods).some(Boolean);

            dot.className = `status-dot ${allOk ? "online" : anyOk ? "partial" : "offline"}`;
            statusText.textContent = allOk
                ? "Gateway Online — All 4 modules connected"
                : anyOk
                    ? "Gateway Online — Partial module availability"
                    : "Gateway Online — Backend modules unavailable";

            pillsWrap.replaceChildren();
            moduleLabels.forEach(([key, label]) => {
                const pill = document.createElement("span");
                const isUp = Boolean(mods[key]);
                pill.className = `status-pill ${isUp ? "ok" : "down"}`;
                pill.textContent = `${label}: ${isUp ? "Connected" : "Offline"}`;
                pillsWrap.appendChild(pill);
            });
        } catch {
            dot.className = "status-dot offline";
            statusText.textContent = "Gateway Offline — Unable to reach API Gateway";
            pillsWrap.replaceChildren();
            moduleLabels.forEach(([, label]) => {
                const pill = document.createElement("span");
                pill.className = `status-pill down`;
                pill.textContent = `${label}: Unavailable`;
                pillsWrap.appendChild(pill);
            });
        }
    }

    const CHAT_PRESETS = {
        hack: {
            question: "Mera Facebook ya WhatsApp hack ho gaya hai, kya karun?",
            reply: "Fauran official recovery process start karein (facebook.com/hacked ya WhatsApp FAQ), apni linked Gmail secure karein, aur unknown devices logout karein. Kisi ko OTP ya password mat dein.",
            tool: "recovery",
            cta: "Open Recovery Assistant →"
        },
        sms: {
            question: "JazzCash / Easypaisa ka fake SMS aaya hai, kaise check karun?",
            reply: "SMS mein maujood kisi link par click na karein aur na PIN/OTP share karein. Financial Scam Check mein ja kar bank/wallet select karein aur sender ID check karein.",
            tool: "financial",
            cta: "Open Financial Scam Check →"
        },
        link: {
            question: "Kisi ne ajeeb link bheja hai, kya yeh safe hai?",
            reply: "Is link ko bilkul open na karein! Link & Website Check mein paste karein — hamara tool bina link khole HTTPS, phishing keywords, aur Google Safe Browsing status check karega.",
            tool: "link",
            cta: "Open Link & Website Check →"
        },
        harassment: {
            question: "Mujhe online blackmail ya harassment ho rahi hai",
            reply: "Aap akelay nahi hain. Har message aur profile ka screenshot save karein. Punjab Virtual Women Police ke liye 15 (Press 2) ya cybercrime ke liye NCCIA Helpline 1799 par rabta karein.",
            tool: "safety",
            cta: "Open Safety Assistance →",
            helplines: ["15 (Police)", "1799 (NCCIA)"]
        },
        cnic: {
            question: "Mera CNIC ya passport gum ho gaya hai",
            reply: "Fauran NADRA Helpline 1777 par maloomat lein aur zaroorat par police report register karwayein taake misuse na ho. Unknown agents ko CNIC copy mat bhejein.",
            tool: "safety",
            cta: "Open Lost Documents Guide →",
            helplines: ["1777 (NADRA)", "15 (Emergency)"]
        },
        otp: {
            question: "Call par bank wale OTP maang rahe hain, kya bataun?",
            reply: "HARGHIZ NAHIN! Asli bank, JazzCash ya Easypaisa kabhi call ya SMS par OTP, PIN ya password nahi maangta. Call foran kaat dein aur official app helpline par report karein.",
            tool: "financial",
            cta: "Screen Message / Check Senders →",
            helplines: ["1799 (NCCIA)"]
        }
    };

    function initHomeChatbot() {
        const input = document.getElementById("assistant-input");
        const send = document.getElementById("assistant-send");
        const thread = document.getElementById("chat-thread");
        const feedback = document.getElementById("assistant-response");
        const retryBtn = document.getElementById("health-retry-btn");

        if (retryBtn) {
            retryBtn.addEventListener("click", checkGatewayHealth);
            checkGatewayHealth();
        }

        const inPages = window.location.pathname.includes("/pages/");
        const pages = {
            recovery: { url: inPages ? "recovery.html" : "pages/recovery.html", cta: "Open Recovery Assistant →", reply: "Yeh masla Account Recovery se mutalliq hai. Neeche button par click karke official recovery guidance aur readiness check use karein." },
            link: { url: inPages ? "link.html" : "pages/link.html", cta: "Open Link & Website Check →", reply: "Kisi bhi mashkook link ko open mat karein. Link & Website Check tool se bina khole passive security scan karein." },
            financial: { url: inPages ? "financial.html" : "pages/financial.html", cta: "Open Financial Scam Check →", reply: "Financial SMS aur wallet fraud se bachne ke liye Financial Scam Check mein institution sender ID aur message verify karein." },
            safety: { url: inPages ? "safety.html" : "pages/safety.html", cta: "Open Safety Assistance →", reply: "Emergency, harassment, ya lost documents ke liye Safety Assistance mein verified Pakistani helplines aur checklists maujood hain." }
        };

        function identifyTool(message) {
            const text = message.toLowerCase();
            const has = (...words) => words.some(w => text.includes(w));

            if (has("suspicious link", "ajeeb link", "check link", "website", "phishing", "url", "http", "link")) return "link";
            if (has("hack", "recover", "bhool", "password", "facebook", "whatsapp", "gmail", "account", "login", "wapas")) return "recovery";
            if (has("otp", "pin", "easypaisa", "jazzcash", "bank", "paise", "paisa", "payment", "sms", "prize", "lottery", "ehsaas", "scam", "fraud")) return "financial";
            if (has("harassment", "blackmail", "threat", "dhamki", "nccia", "cnic", "passport", "gum", "lost", "police", "danger", "khatra", "safety", "help")) return "safety";
            return null;
        }

        function appendBubble(role, text, options = {}) {
            if (!thread) return;
            const bubble = document.createElement("div");
            bubble.className = `chat-bubble ${role}`;

            const label = document.createElement("strong");
            label.textContent = role === "user" ? "Aap (You):" : "CyberShield Helper:";

            const body = document.createElement("span");
            body.textContent = text;

            bubble.append(label, body);

            if (role === "bot" && (options.tool || options.helplines)) {
                const row = document.createElement("div");
                row.className = "chat-action-row";

                if (options.tool && pages[options.tool]) {
                    const a = document.createElement("a");
                    a.className = "btn-primary";
                    a.style.padding = "8px 14px";
                    a.style.fontSize = "12.5px";
                    a.href = pages[options.tool].url;
                    a.textContent = options.cta || pages[options.tool].cta;
                    row.appendChild(a);
                }

                (options.helplines || []).forEach(h => {
                    const chip = document.createElement("span");
                    chip.className = "telemetry-chip";
                    chip.textContent = h;
                    row.appendChild(chip);
                });

                bubble.appendChild(row);
            }

            thread.appendChild(bubble);
            thread.scrollTop = thread.scrollHeight;
        }

        function handleQuestion(text, preset = null) {
            const clean = String(text || "").trim();
            if (!clean) {
                if (feedback) feedback.textContent = "Meherbani karke apna sawal likhein ya upar kisi Roman Urdu button par click karein.";
                input?.focus();
                return;
            }
            if (feedback) feedback.textContent = "";

            appendBubble("user", clean);

            if (preset) {
                appendBubble("bot", preset.reply, {
                    tool: preset.tool,
                    cta: preset.cta,
                    helplines: preset.helplines
                });
                return;
            }

            const matched = identifyTool(clean);
            if (matched && pages[matched]) {
                appendBubble("bot", pages[matched].reply, {
                    tool: matched,
                    cta: pages[matched].cta
                });
            } else {
                appendBubble(
                    "bot",
                    "Barah-e-karam thora wazeh likhein ke aapka masla account hack/recovery, mashkook link, bank/JazzCash SMS, ya online safety/CNIC ke bare mein hai — ya neeche diye 4 modules mein se choose karein."
                );
            }
        }

        document.querySelectorAll("[data-chat-preset]").forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.chatPreset;
                const preset = CHAT_PRESETS[key];
                if (preset) handleQuestion(preset.question, preset);
            });
        });

        if (send) {
            send.addEventListener("click", () => {
                const val = input ? input.value : "";
                if (input) input.value = "";
                handleQuestion(val);
            });
        }

        if (input) {
            input.addEventListener("keydown", event => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    const val = input.value;
                    input.value = "";
                    handleQuestion(val);
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        initSidebarNav();
        initHomeChatbot();

        const year = document.getElementById("current-year");
        if (year) year.textContent = new Date().getFullYear();
    });
})();
