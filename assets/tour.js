"use strict";

/* DIGITAL SAFETY TOOLKIT - GUIDED WALKTHROUGH & CONTEXTUAL TOUR */

(() => {
    const TOURS = {
        home: [
            {
                title: "Step 1: Check System Status & Choose a Tool",
                body: "Review live Gateway connectivity at the top, or use Quick Assistance / the four crystal cards below to open the module matching your concern."
            },
            {
                title: "Step 2: Share Descriptions Only (Never Secrets)",
                body: "Describe what happened or paste a suspicious URL or SMS safely. Never enter passwords, OTPs, PINs, or CNIC numbers."
            },
            {
                title: "Step 3: Follow Risk Labels & Official Channels",
                body: "Each result combines automated checks with labeled risk levels (LOW, MEDIUM, HIGH, CRITICAL) and verified Pakistani official links or helplines."
            }
        ],
        recovery: [
            {
                title: "Step 1: Select Platform Group & Describe Issue",
                body: "Pick your account under Social & Messaging, Email, or Banking & Wallets, or click a Recovery Checklist scenario on the right to prepare."
            },
            {
                title: "Step 2: Request Structured Guidance",
                body: "Submit your description (never passwords or OTPs). The Gateway runs rule-based C++/Python checks plus AI guidance when configured."
            },
            {
                title: "Step 3: Use Official Recovery Links",
                body: "Review your risk/priority label, follow the numbered steps, and open only the official recovery URLs provided below the result."
            }
        ],
        link: [
            {
                title: "Step 1: Paste a URL or Domain",
                body: "Enter a full URL (https://...) or plain domain (example.com). Submitted links are analyzed passively and never opened or previewed."
            },
            {
                title: "Step 2: Inspect Local & Reputation Checks",
                body: "Review the URL Breakdown submodule to understand HTTPS, raw IP detection, keyword flags, and Google Safe Browsing lookup status."
            },
            {
                title: "Step 3: Interpret the Risk Score Carefully",
                body: "LOW risk means no issues were found in the checks performed—not a 100% safety guarantee. Always verify domains before signing in."
            }
        ],
        financial: [
            {
                title: "Step 1: Pick Institution & Sender",
                body: "Choose the bank or wallet (loaded live from 44 Pakistani institutions) or use the Institution Lookup submodule to check official sender IDs."
            },
            {
                title: "Step 2: Paste SMS or Try a Harmless Sample",
                body: "Paste a suspicious message (remove personal numbers first) or click any Scam Scenario sample on the right to test safely."
            },
            {
                title: "Step 3: Verify Independently",
                body: "Even a matched sender ID can be spoofed and is not proof of authenticity. Always call your bank's official helpline before acting."
            }
        ],
        safety: [
            {
                title: "Step 1: Check Immediate Emergency Contacts First",
                body: "Urgent numbers (Police 15, Rescue 1122, Virtual Women Police 15 Press 2, NCCIA 1799, NADRA 1777) are always visible at the top."
            },
            {
                title: "Step 2: Pick a Category or Describe Your Concern",
                body: "Browse the 8 urgency-grouped categories in the Quick-Help Finder or submit your situation to get tailored guidance and checklists."
            },
            {
                title: "Step 3: Follow Official Reporting Steps",
                body: "Preserve screenshots and timelines safely and submit complaints only through the official government portals listed."
            }
        ]
    };

    function getTourKey() {
        const moduleName = document.body.dataset.module;
        if (moduleName && TOURS[moduleName]) return moduleName;
        return "home";
    }

    function storageKey(key) {
        return `dst_tour_seen_${key}`;
    }

    function readPreference(key) {
        try {
            return window.localStorage.getItem(storageKey(key)) === "1";
        } catch {
            return false;
        }
    }

    function savePreference(key) {
        try {
            window.localStorage.setItem(storageKey(key), "1");
        } catch {
            // Storage unavailable; ignore cleanly
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const panel = document.getElementById("tour-panel");
        const triggerBtn = document.getElementById("tour-trigger");
        const heroBtn = document.getElementById("hero-tour-btn");
        if (!panel) return;

        const key = getTourKey();
        const steps = TOURS[key] || TOURS.home;
        let stepIndex = 0;

        function closeTour(markDone) {
            if (markDone) savePreference(key);
            panel.hidden = true;
            panel.replaceChildren();
        }

        function renderStep() {
            const current = steps[stepIndex];
            const isFirst = stepIndex === 0;
            const isLast = stepIndex === steps.length - 1;

            panel.hidden = false;
            panel.replaceChildren();

            const header = document.createElement("div");
            header.className = "tour-header";

            const pill = document.createElement("span");
            pill.className = "tour-step-pill";
            pill.textContent = `Guided Tour · Step ${stepIndex + 1} of ${steps.length}`;

            const skipTop = document.createElement("button");
            skipTop.type = "button";
            skipTop.className = "btn-ghost";
            skipTop.textContent = "Skip";
            skipTop.addEventListener("click", () => closeTour(true));

            header.append(pill, skipTop);

            const title = document.createElement("h3");
            title.textContent = current.title;

            const body = document.createElement("p");
            body.textContent = current.body;

            const controls = document.createElement("div");
            controls.className = "tour-controls";

            const leftGroup = document.createElement("div");
            leftGroup.className = "tour-btn-group";

            if (!isFirst) {
                const backBtn = document.createElement("button");
                backBtn.type = "button";
                backBtn.className = "btn-ghost";
                backBtn.textContent = "← Back";
                backBtn.addEventListener("click", () => {
                    stepIndex -= 1;
                    renderStep();
                });
                leftGroup.appendChild(backBtn);
            }

            const rightGroup = document.createElement("div");
            rightGroup.className = "tour-btn-group";

            if (!isLast) {
                const nextBtn = document.createElement("button");
                nextBtn.type = "button";
                nextBtn.className = "btn-primary";
                nextBtn.textContent = "Continue →";
                nextBtn.addEventListener("click", () => {
                    stepIndex += 1;
                    renderStep();
                });
                rightGroup.appendChild(nextBtn);
            } else {
                const finishBtn = document.createElement("button");
                finishBtn.type = "button";
                finishBtn.className = "btn-primary";
                finishBtn.textContent = "Finish Guide";
                finishBtn.addEventListener("click", () => closeTour(true));
                rightGroup.appendChild(finishBtn);
            }

            controls.append(leftGroup, rightGroup);
            panel.append(header, title, body, controls);
        }

        function openTour() {
            stepIndex = 0;
            renderStep();
            panel.scrollIntoView({ block: "nearest" });
        }

        if (triggerBtn) triggerBtn.addEventListener("click", openTour);
        if (heroBtn) heroBtn.addEventListener("click", openTour);

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !panel.hidden) {
                closeTour(true);
            }
        });

        if (!readPreference(key)) {
            renderStep();
        }
    });
})();
