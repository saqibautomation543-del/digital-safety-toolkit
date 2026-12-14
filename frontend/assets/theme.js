"use strict";

/* DIGITAL SAFETY TOOLKIT - 10 FULL-SITE CRYSTAL THEMES ENGINE */

(() => {
    const STORAGE_KEY = "dst_ui_template_v2";

    const THEMES = {
        crystal_white_blue: {
            label: "Crystal White & Blue",
            mode: "light",
            swatch: "linear-gradient(135deg, #ffffff 35%, #0057ff 100%)",
            particle: "0, 102, 255",
            secondary: "14, 165, 233",
            vars: {
                "--bg-page": "radial-gradient(circle at 12% 8%, rgba(0, 102, 255, 0.14), transparent 38%), radial-gradient(circle at 88% 15%, rgba(14, 165, 233, 0.16), transparent 34%), linear-gradient(180deg, #ffffff 0%, #f1f7ff 54%, #e5f0ff 100%)",
                "--bg-deep": "#f5f9ff",
                "--bg-navy": "#e9f2ff",
                "--surface-crystal": "rgba(255, 255, 255, 0.78)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.94)",
                "--surface-solid": "#ffffff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.92), rgba(235, 245, 255, 0.86))",
                "--surface-input": "#f4f8ff",
                "--header-bg": "rgba(255, 255, 255, 0.86)",
                "--footer-bg": "rgba(241, 247, 255, 0.96)",
                "--nav-bg": "rgba(235, 244, 255, 0.88)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(0, 102, 255, 0.16), rgba(14, 165, 233, 0.12))",
                "--nav-active-text": "#0047b3",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.9)",
                "--btn-ghost-text": "#0a1f44",
                "--btn-primary-bg": "linear-gradient(135deg, #0052e0, #0ea5e9)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#0057ff",
                "--cyan": "#0284c7",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#081734",
                "--text-secondary": "#1e3a5f",
                "--text-muted": "#4b6484",
                "--heading-accent": "#0052cc",
                "--eyebrow-bg": "rgba(0, 102, 255, 0.1)",
                "--eyebrow-border": "rgba(0, 102, 255, 0.28)",
                "--eyebrow-text": "#004ec2",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #edf5ff)",
                "--bubble-bot-text": "#0b1f44",
                "--chat-bg": "rgba(232, 242, 255, 0.65)",
                "--border-crystal": "rgba(0, 102, 255, 0.2)",
                "--border-bevel": "rgba(255, 255, 255, 0.95)",
                "--shadow-crystal": "0 18px 42px rgba(10, 46, 110, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.14)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.16)",
                "--risk-med-border": "rgba(217, 119, 6, 0.5)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.14)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.16)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.9), rgba(255, 241, 242, 0.95))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        ds_signature: {
            label: "DS Brand Blue & Gold",
            mode: "light",
            swatch: "linear-gradient(135deg, #0057ff 45%, #f59e0b 100%)",
            particle: "0, 87, 255",
            secondary: "245, 158, 11",
            vars: {
                "--bg-page": "radial-gradient(circle at 14% 12%, rgba(0, 87, 255, 0.14), transparent 38%), radial-gradient(circle at 86% 18%, rgba(245, 158, 11, 0.18), transparent 34%), linear-gradient(180deg, #ffffff 0%, #f5f8ff 52%, #fff8eb 100%)",
                "--bg-deep": "#ffffff",
                "--bg-navy": "#f3f7ff",
                "--surface-crystal": "rgba(255, 255, 255, 0.82)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.96)",
                "--surface-solid": "#ffffff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.95), rgba(240, 247, 255, 0.88))",
                "--surface-input": "#f7faff",
                "--header-bg": "rgba(255, 255, 255, 0.9)",
                "--footer-bg": "rgba(244, 248, 255, 0.96)",
                "--nav-bg": "rgba(239, 246, 255, 0.9)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(0, 87, 255, 0.14), rgba(245, 158, 11, 0.14))",
                "--nav-active-text": "#0044b8",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.92)",
                "--btn-ghost-text": "#091b3a",
                "--btn-primary-bg": "linear-gradient(135deg, #004be0, #f59e0b)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#004be0",
                "--cyan": "#d97706",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#091833",
                "--text-secondary": "#1e3a5f",
                "--text-muted": "#4b6282",
                "--heading-accent": "#0047c4",
                "--eyebrow-bg": "rgba(245, 158, 11, 0.14)",
                "--eyebrow-border": "rgba(217, 119, 6, 0.38)",
                "--eyebrow-text": "#9a5004",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #f2f7ff)",
                "--bubble-bot-text": "#0b1f44",
                "--chat-bg": "rgba(238, 245, 255, 0.72)",
                "--border-crystal": "rgba(0, 87, 255, 0.22)",
                "--border-bevel": "rgba(255, 255, 255, 0.98)",
                "--shadow-crystal": "0 18px 44px rgba(12, 42, 98, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.14)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.18)",
                "--risk-med-border": "rgba(217, 119, 6, 0.52)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.14)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.16)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.92), rgba(255, 241, 242, 0.96))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        arctic_sapphire: {
            label: "Arctic Ice & Cobalt",
            mode: "light",
            swatch: "linear-gradient(135deg, #bae6fd 35%, #2563eb 100%)",
            particle: "2, 132, 199",
            secondary: "37, 99, 235",
            vars: {
                "--bg-page": "radial-gradient(circle at 18% 10%, rgba(14, 165, 233, 0.22), transparent 40%), radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.18), transparent 38%), linear-gradient(180deg, #eef6ff 0%, #dcebff 55%, #cfe3ff 100%)",
                "--bg-deep": "#e8f2ff",
                "--bg-navy": "#d8e9ff",
                "--surface-crystal": "rgba(255, 255, 255, 0.68)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.88)",
                "--surface-solid": "#f7fbff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.84), rgba(219, 234, 254, 0.74))",
                "--surface-input": "#ffffff",
                "--header-bg": "rgba(238, 246, 255, 0.84)",
                "--footer-bg": "rgba(219, 234, 254, 0.94)",
                "--nav-bg": "rgba(255, 255, 255, 0.74)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(2, 132, 199, 0.18), rgba(37, 99, 235, 0.14))",
                "--nav-active-text": "#0c4a6e",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.86)",
                "--btn-ghost-text": "#082f49",
                "--btn-primary-bg": "linear-gradient(135deg, #0284c7, #2563eb)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#2563eb",
                "--cyan": "#0284c7",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#06203d",
                "--text-secondary": "#16406b",
                "--text-muted": "#3f658c",
                "--heading-accent": "#0369a1",
                "--eyebrow-bg": "rgba(2, 132, 199, 0.12)",
                "--eyebrow-border": "rgba(2, 132, 199, 0.34)",
                "--eyebrow-text": "#075985",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #e6f2ff)",
                "--bubble-bot-text": "#08203c",
                "--chat-bg": "rgba(255, 255, 255, 0.56)",
                "--border-crystal": "rgba(2, 132, 199, 0.26)",
                "--border-bevel": "rgba(255, 255, 255, 0.95)",
                "--shadow-crystal": "0 18px 42px rgba(3, 105, 161, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.16)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.18)",
                "--risk-med-border": "rgba(217, 119, 6, 0.52)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.15)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.18)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.92), rgba(255, 241, 242, 0.95))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        mint_pearl: {
            label: "Pearl White & Emerald",
            mode: "light",
            swatch: "linear-gradient(135deg, #ffffff 35%, #059669 100%)",
            particle: "5, 150, 105",
            secondary: "14, 165, 233",
            vars: {
                "--bg-page": "radial-gradient(circle at 12% 10%, rgba(16, 185, 129, 0.14), transparent 38%), radial-gradient(circle at 86% 16%, rgba(14, 165, 233, 0.14), transparent 36%), linear-gradient(180deg, #ffffff 0%, #effcf6 56%, #e2f8ef 100%)",
                "--bg-deep": "#f4fdf9",
                "--bg-navy": "#e6f9f0",
                "--surface-crystal": "rgba(255, 255, 255, 0.8)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.95)",
                "--surface-solid": "#ffffff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.94), rgba(236, 253, 245, 0.86))",
                "--surface-input": "#f3fcf8",
                "--header-bg": "rgba(255, 255, 255, 0.88)",
                "--footer-bg": "rgba(240, 253, 248, 0.96)",
                "--nav-bg": "rgba(236, 253, 245, 0.88)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(5, 150, 105, 0.16), rgba(14, 165, 233, 0.12))",
                "--nav-active-text": "#065f46",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.92)",
                "--btn-ghost-text": "#064e3b",
                "--btn-primary-bg": "linear-gradient(135deg, #059669, #0284c7)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#059669",
                "--cyan": "#0d9488",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#052e23",
                "--text-secondary": "#115e46",
                "--text-muted": "#3f6e5f",
                "--heading-accent": "#047857",
                "--eyebrow-bg": "rgba(5, 150, 105, 0.11)",
                "--eyebrow-border": "rgba(5, 150, 105, 0.3)",
                "--eyebrow-text": "#065f46",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #ecfdf5)",
                "--bubble-bot-text": "#064e3b",
                "--chat-bg": "rgba(220, 252, 239, 0.55)",
                "--border-crystal": "rgba(5, 150, 105, 0.22)",
                "--border-bevel": "rgba(255, 255, 255, 0.96)",
                "--shadow-crystal": "0 18px 42px rgba(6, 78, 59, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.16)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.16)",
                "--risk-med-border": "rgba(217, 119, 6, 0.5)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.14)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.16)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.92), rgba(255, 241, 242, 0.95))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        lavender_prism: {
            label: "Silver & Royal Indigo",
            mode: "light",
            swatch: "linear-gradient(135deg, #f8fafc 35%, #4f46e5 100%)",
            particle: "79, 70, 229",
            secondary: "0, 102, 255",
            vars: {
                "--bg-page": "radial-gradient(circle at 12% 10%, rgba(79, 70, 229, 0.14), transparent 38%), radial-gradient(circle at 86% 18%, rgba(14, 165, 233, 0.14), transparent 36%), linear-gradient(180deg, #ffffff 0%, #f3f4ff 55%, #e8ebff 100%)",
                "--bg-deep": "#f7f7ff",
                "--bg-navy": "#eceeff",
                "--surface-crystal": "rgba(255, 255, 255, 0.8)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.95)",
                "--surface-solid": "#ffffff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.94), rgba(238, 240, 255, 0.86))",
                "--surface-input": "#f6f7ff",
                "--header-bg": "rgba(255, 255, 255, 0.88)",
                "--footer-bg": "rgba(241, 243, 255, 0.96)",
                "--nav-bg": "rgba(238, 240, 255, 0.88)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(79, 70, 229, 0.16), rgba(37, 99, 235, 0.12))",
                "--nav-active-text": "#3730a3",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.9)",
                "--btn-ghost-text": "#1e1b4b",
                "--btn-primary-bg": "linear-gradient(135deg, #4f46e5, #0057ff)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#4f46e5",
                "--cyan": "#2563eb",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#14113a",
                "--text-secondary": "#2e2a66",
                "--text-muted": "#5a5687",
                "--heading-accent": "#4338ca",
                "--eyebrow-bg": "rgba(79, 70, 229, 0.11)",
                "--eyebrow-border": "rgba(79, 70, 229, 0.3)",
                "--eyebrow-text": "#3730a3",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #eef0ff)",
                "--bubble-bot-text": "#1e1b4b",
                "--chat-bg": "rgba(232, 235, 255, 0.62)",
                "--border-crystal": "rgba(79, 70, 229, 0.22)",
                "--border-bevel": "rgba(255, 255, 255, 0.96)",
                "--shadow-crystal": "0 18px 42px rgba(49, 46, 129, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.14)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.16)",
                "--risk-med-border": "rgba(217, 119, 6, 0.5)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.14)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.16)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.92), rgba(255, 241, 242, 0.95))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        platinum_slate: {
            label: "Platinum Slate & Teal",
            mode: "light",
            swatch: "linear-gradient(135deg, #e2e8f0 35%, #0f766e 100%)",
            particle: "15, 118, 110",
            secondary: "2, 132, 199",
            vars: {
                "--bg-page": "radial-gradient(circle at 15% 10%, rgba(13, 148, 136, 0.14), transparent 38%), radial-gradient(circle at 85% 18%, rgba(2, 132, 199, 0.14), transparent 36%), linear-gradient(180deg, #f8fafc 0%, #f1f5f9 55%, #e2e8f0 100%)",
                "--bg-deep": "#f8fafc",
                "--bg-navy": "#e2e8f0",
                "--surface-crystal": "rgba(255, 255, 255, 0.82)",
                "--surface-crystal-strong": "rgba(255, 255, 255, 0.96)",
                "--surface-solid": "#ffffff",
                "--surface-card": "linear-gradient(155deg, rgba(255, 255, 255, 0.96), rgba(241, 245, 249, 0.9))",
                "--surface-input": "#f8fafc",
                "--header-bg": "rgba(248, 250, 252, 0.9)",
                "--footer-bg": "rgba(241, 245, 249, 0.96)",
                "--nav-bg": "rgba(226, 232, 240, 0.72)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(15, 118, 110, 0.16), rgba(2, 132, 199, 0.12))",
                "--nav-active-text": "#115e59",
                "--btn-ghost-bg": "rgba(255, 255, 255, 0.94)",
                "--btn-ghost-text": "#0f172a",
                "--btn-primary-bg": "linear-gradient(135deg, #0f766e, #0284c7)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#0f766e",
                "--cyan": "#0284c7",
                "--gold-accent": "#f59e0b",
                "--text-primary": "#0f172a",
                "--text-secondary": "#334155",
                "--text-muted": "#475569",
                "--heading-accent": "#0f766e",
                "--eyebrow-bg": "rgba(15, 118, 110, 0.11)",
                "--eyebrow-border": "rgba(15, 118, 110, 0.3)",
                "--eyebrow-text": "#115e59",
                "--bubble-bot-bg": "linear-gradient(145deg, #ffffff, #f1f5f9)",
                "--bubble-bot-text": "#0f172a",
                "--chat-bg": "rgba(226, 232, 240, 0.55)",
                "--border-crystal": "rgba(15, 118, 110, 0.22)",
                "--border-bevel": "rgba(255, 255, 255, 0.98)",
                "--shadow-crystal": "0 18px 42px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.14)",
                "--risk-low-border": "rgba(5, 150, 105, 0.45)",
                "--risk-low-text": "#065f46",
                "--risk-med-bg": "rgba(245, 158, 11, 0.16)",
                "--risk-med-border": "rgba(217, 119, 6, 0.5)",
                "--risk-med-text": "#92400e",
                "--risk-high-bg": "rgba(239, 68, 68, 0.14)",
                "--risk-high-border": "rgba(220, 38, 38, 0.5)",
                "--risk-high-text": "#991b1b",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.16)",
                "--risk-crit-border": "rgba(190, 18, 60, 0.6)",
                "--risk-crit-text": "#881337",
                "--urgent-bg": "linear-gradient(135deg, rgba(254, 226, 226, 0.92), rgba(255, 241, 242, 0.95))",
                "--urgent-border": "rgba(220, 38, 38, 0.4)",
                "--urgent-title": "#991b1b",
                "--urgent-chip-bg": "#ffffff"
            }
        },
        navy_crystal: {
            label: "Deep Navy Cyber",
            mode: "dark",
            swatch: "linear-gradient(135deg, #061126 35%, #38e8ff 100%)",
            particle: "56, 232, 255",
            secondary: "96, 165, 250",
            vars: {
                "--bg-page": "radial-gradient(circle at 12% 10%, rgba(59, 130, 246, 0.24), transparent 36%), radial-gradient(circle at 86% 18%, rgba(56, 232, 255, 0.16), transparent 32%), radial-gradient(circle at 50% 95%, rgba(30, 64, 175, 0.22), transparent 45%), linear-gradient(180deg, #030916 0%, #061126 55%, #050f22 100%)",
                "--bg-deep": "#030916",
                "--bg-navy": "#061126",
                "--surface-crystal": "rgba(10, 25, 54, 0.72)",
                "--surface-crystal-strong": "rgba(15, 34, 68, 0.9)",
                "--surface-solid": "#0b1a36",
                "--surface-card": "linear-gradient(160deg, rgba(16, 36, 72, 0.84), rgba(8, 20, 44, 0.9))",
                "--surface-input": "#061024",
                "--header-bg": "rgba(5, 13, 29, 0.84)",
                "--footer-bg": "rgba(4, 11, 24, 0.94)",
                "--nav-bg": "rgba(11, 25, 51, 0.65)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(59, 130, 246, 0.34), rgba(14, 116, 144, 0.24))",
                "--nav-active-text": "#ffffff",
                "--btn-ghost-bg": "rgba(15, 34, 68, 0.72)",
                "--btn-ghost-text": "#f1f5f9",
                "--btn-primary-bg": "linear-gradient(135deg, #2563eb, #38e8ff)",
                "--btn-primary-text": "#031126",
                "--blue-electric": "#3b82f6",
                "--cyan": "#38e8ff",
                "--gold-accent": "#fbbf24",
                "--text-primary": "#f1f5f9",
                "--text-secondary": "#cbd5e1",
                "--text-muted": "#94a3b8",
                "--heading-accent": "#93c5fd",
                "--eyebrow-bg": "rgba(56, 232, 255, 0.1)",
                "--eyebrow-border": "rgba(56, 232, 255, 0.35)",
                "--eyebrow-text": "#93e8ff",
                "--bubble-bot-bg": "linear-gradient(145deg, rgba(17, 41, 82, 0.92), rgba(11, 27, 56, 0.96))",
                "--bubble-bot-text": "#f1f5f9",
                "--chat-bg": "rgba(5, 13, 29, 0.72)",
                "--border-crystal": "rgba(125, 211, 252, 0.24)",
                "--border-bevel": "rgba(255, 255, 255, 0.14)",
                "--shadow-crystal": "0 20px 50px rgba(2, 8, 22, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.16)",
                "--risk-low-border": "rgba(52, 211, 153, 0.45)",
                "--risk-low-text": "#6ee7b7",
                "--risk-med-bg": "rgba(245, 158, 11, 0.16)",
                "--risk-med-border": "rgba(251, 191, 36, 0.45)",
                "--risk-med-text": "#fde68a",
                "--risk-high-bg": "rgba(239, 68, 68, 0.18)",
                "--risk-high-border": "rgba(248, 113, 113, 0.52)",
                "--risk-high-text": "#fca5a5",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.26)",
                "--risk-crit-border": "rgba(251, 113, 133, 0.7)",
                "--risk-crit-text": "#fecdd3",
                "--urgent-bg": "linear-gradient(135deg, rgba(127, 29, 29, 0.42), rgba(15, 23, 42, 0.94))",
                "--urgent-border": "rgba(248, 113, 113, 0.45)",
                "--urgent-title": "#fecaca",
                "--urgent-chip-bg": "rgba(15, 23, 42, 0.85)"
            }
        },
        obsidian_gold: {
            label: "Obsidian Royal Gold",
            mode: "dark",
            swatch: "linear-gradient(135deg, #121018 35%, #fbbf24 100%)",
            particle: "251, 191, 36",
            secondary: "96, 165, 250",
            vars: {
                "--bg-page": "radial-gradient(circle at 15% 12%, rgba(245, 158, 11, 0.18), transparent 38%), radial-gradient(circle at 85% 20%, rgba(59, 130, 246, 0.16), transparent 36%), linear-gradient(180deg, #09080c 0%, #121018 55%, #0d0b12 100%)",
                "--bg-deep": "#09080c",
                "--bg-navy": "#121018",
                "--surface-crystal": "rgba(24, 20, 31, 0.78)",
                "--surface-crystal-strong": "rgba(32, 26, 42, 0.92)",
                "--surface-solid": "#17131f",
                "--surface-card": "linear-gradient(160deg, rgba(30, 25, 40, 0.88), rgba(16, 13, 24, 0.94))",
                "--surface-input": "#0e0c14",
                "--header-bg": "rgba(10, 9, 14, 0.86)",
                "--footer-bg": "rgba(9, 8, 12, 0.95)",
                "--nav-bg": "rgba(24, 20, 31, 0.78)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(245, 158, 11, 0.24), rgba(217, 119, 6, 0.18))",
                "--nav-active-text": "#fef3c7",
                "--btn-ghost-bg": "rgba(28, 24, 36, 0.82)",
                "--btn-ghost-text": "#fef3c7",
                "--btn-primary-bg": "linear-gradient(135deg, #d97706, #fbbf24)",
                "--btn-primary-text": "#09080c",
                "--blue-electric": "#d97706",
                "--cyan": "#fbbf24",
                "--gold-accent": "#fbbf24",
                "--text-primary": "#f8fafc",
                "--text-secondary": "#e2e8f0",
                "--text-muted": "#a1a1aa",
                "--heading-accent": "#fcd34d",
                "--eyebrow-bg": "rgba(251, 191, 36, 0.12)",
                "--eyebrow-border": "rgba(251, 191, 36, 0.36)",
                "--eyebrow-text": "#fde68a",
                "--bubble-bot-bg": "linear-gradient(145deg, rgba(34, 28, 44, 0.94), rgba(20, 17, 28, 0.96))",
                "--bubble-bot-text": "#f8fafc",
                "--chat-bg": "rgba(11, 9, 16, 0.78)",
                "--border-crystal": "rgba(251, 191, 36, 0.28)",
                "--border-bevel": "rgba(255, 255, 255, 0.12)",
                "--shadow-crystal": "0 20px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.16)",
                "--risk-low-border": "rgba(52, 211, 153, 0.45)",
                "--risk-low-text": "#6ee7b7",
                "--risk-med-bg": "rgba(245, 158, 11, 0.18)",
                "--risk-med-border": "rgba(251, 191, 36, 0.48)",
                "--risk-med-text": "#fde68a",
                "--risk-high-bg": "rgba(239, 68, 68, 0.18)",
                "--risk-high-border": "rgba(248, 113, 113, 0.52)",
                "--risk-high-text": "#fca5a5",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.26)",
                "--risk-crit-border": "rgba(251, 113, 133, 0.7)",
                "--risk-crit-text": "#fecdd3",
                "--urgent-bg": "linear-gradient(135deg, rgba(127, 29, 29, 0.45), rgba(18, 14, 24, 0.94))",
                "--urgent-border": "rgba(248, 113, 113, 0.48)",
                "--urgent-title": "#fecaca",
                "--urgent-chip-bg": "rgba(18, 14, 24, 0.88)"
            }
        },
        emerald_matrix: {
            label: "Emerald Cyber Matrix",
            mode: "dark",
            swatch: "linear-gradient(135deg, #031514 35%, #34d399 100%)",
            particle: "52, 211, 153",
            secondary: "16, 185, 129",
            vars: {
                "--bg-page": "radial-gradient(circle at 14% 12%, rgba(16, 185, 129, 0.2), transparent 38%), radial-gradient(circle at 86% 20%, rgba(52, 211, 153, 0.16), transparent 34%), linear-gradient(180deg, #020e0d 0%, #051c1a 55%, #031413 100%)",
                "--bg-deep": "#020e0d",
                "--bg-navy": "#051c1a",
                "--surface-crystal": "rgba(6, 32, 30, 0.76)",
                "--surface-crystal-strong": "rgba(9, 44, 41, 0.92)",
                "--surface-solid": "#062321",
                "--surface-card": "linear-gradient(160deg, rgba(8, 40, 37, 0.86), rgba(4, 24, 22, 0.94))",
                "--surface-input": "#041615",
                "--header-bg": "rgba(3, 16, 15, 0.86)",
                "--footer-bg": "rgba(2, 12, 11, 0.95)",
                "--nav-bg": "rgba(6, 32, 30, 0.72)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(52, 211, 153, 0.25), rgba(16, 185, 129, 0.16))",
                "--nav-active-text": "#d1fae5",
                "--btn-ghost-bg": "rgba(8, 40, 37, 0.78)",
                "--btn-ghost-text": "#ecfdf5",
                "--btn-primary-bg": "linear-gradient(135deg, #059669, #34d399)",
                "--btn-primary-text": "#022c22",
                "--blue-electric": "#10b981",
                "--cyan": "#34d399",
                "--gold-accent": "#fbbf24",
                "--text-primary": "#ecfdf5",
                "--text-secondary": "#a7f3d0",
                "--text-muted": "#6ee7b7",
                "--heading-accent": "#6ee7b7",
                "--eyebrow-bg": "rgba(52, 211, 153, 0.12)",
                "--eyebrow-border": "rgba(52, 211, 153, 0.36)",
                "--eyebrow-text": "#6ee7b7",
                "--bubble-bot-bg": "linear-gradient(145deg, rgba(8, 42, 38, 0.94), rgba(4, 25, 23, 0.96))",
                "--bubble-bot-text": "#ecfdf5",
                "--chat-bg": "rgba(3, 18, 17, 0.78)",
                "--border-crystal": "rgba(52, 211, 153, 0.26)",
                "--border-bevel": "rgba(255, 255, 255, 0.12)",
                "--shadow-crystal": "0 20px 50px rgba(0, 12, 10, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.2)",
                "--risk-low-border": "rgba(52, 211, 153, 0.5)",
                "--risk-low-text": "#6ee7b7",
                "--risk-med-bg": "rgba(245, 158, 11, 0.18)",
                "--risk-med-border": "rgba(251, 191, 36, 0.45)",
                "--risk-med-text": "#fde68a",
                "--risk-high-bg": "rgba(239, 68, 68, 0.18)",
                "--risk-high-border": "rgba(248, 113, 113, 0.52)",
                "--risk-high-text": "#fca5a5",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.26)",
                "--risk-crit-border": "rgba(251, 113, 133, 0.7)",
                "--risk-crit-text": "#fecdd3",
                "--urgent-bg": "linear-gradient(135deg, rgba(127, 29, 29, 0.45), rgba(4, 24, 22, 0.94))",
                "--urgent-border": "rgba(248, 113, 113, 0.45)",
                "--urgent-title": "#fecaca",
                "--urgent-chip-bg": "rgba(4, 24, 22, 0.88)"
            }
        },
        aurora_violet: {
            label: "Aurora Neon Violet",
            mode: "dark",
            swatch: "linear-gradient(135deg, #100c2e 35%, #c084fc 100%)",
            particle: "192, 132, 252",
            secondary: "56, 189, 248",
            vars: {
                "--bg-page": "radial-gradient(circle at 14% 12%, rgba(168, 85, 247, 0.22), transparent 38%), radial-gradient(circle at 86% 18%, rgba(56, 189, 248, 0.18), transparent 34%), linear-gradient(180deg, #070517 0%, #100c2e 55%, #0a0721 100%)",
                "--bg-deep": "#070517",
                "--bg-navy": "#100c2e",
                "--surface-crystal": "rgba(21, 16, 56, 0.76)",
                "--surface-crystal-strong": "rgba(28, 22, 74, 0.92)",
                "--surface-solid": "#130f36",
                "--surface-card": "linear-gradient(160deg, rgba(26, 20, 68, 0.86), rgba(14, 10, 42, 0.94))",
                "--surface-input": "#0b0824",
                "--header-bg": "rgba(9, 7, 28, 0.86)",
                "--footer-bg": "rgba(7, 5, 22, 0.95)",
                "--nav-bg": "rgba(21, 16, 56, 0.74)",
                "--nav-active-bg": "linear-gradient(180deg, rgba(168, 85, 247, 0.3), rgba(56, 189, 248, 0.18))",
                "--nav-active-text": "#f3e8ff",
                "--btn-ghost-bg": "rgba(26, 20, 68, 0.78)",
                "--btn-ghost-text": "#f3e8ff",
                "--btn-primary-bg": "linear-gradient(135deg, #9333ea, #38bdf8)",
                "--btn-primary-text": "#ffffff",
                "--blue-electric": "#a855f7",
                "--cyan": "#38bdf8",
                "--gold-accent": "#fbbf24",
                "--text-primary": "#f5f3ff",
                "--text-secondary": "#ddd6fe",
                "--text-muted": "#a78bfa",
                "--heading-accent": "#d8b4fe",
                "--eyebrow-bg": "rgba(192, 132, 252, 0.14)",
                "--eyebrow-border": "rgba(192, 132, 252, 0.36)",
                "--eyebrow-text": "#e9d5ff",
                "--bubble-bot-bg": "linear-gradient(145deg, rgba(28, 22, 72, 0.94), rgba(16, 12, 46, 0.96))",
                "--bubble-bot-text": "#f5f3ff",
                "--chat-bg": "rgba(10, 7, 32, 0.78)",
                "--border-crystal": "rgba(192, 132, 252, 0.28)",
                "--border-bevel": "rgba(255, 255, 255, 0.12)",
                "--shadow-crystal": "0 20px 50px rgba(6, 4, 24, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                "--risk-low-bg": "rgba(16, 185, 129, 0.16)",
                "--risk-low-border": "rgba(52, 211, 153, 0.45)",
                "--risk-low-text": "#6ee7b7",
                "--risk-med-bg": "rgba(245, 158, 11, 0.18)",
                "--risk-med-border": "rgba(251, 191, 36, 0.45)",
                "--risk-med-text": "#fde68a",
                "--risk-high-bg": "rgba(239, 68, 68, 0.18)",
                "--risk-high-border": "rgba(248, 113, 113, 0.52)",
                "--risk-high-text": "#fca5a5",
                "--risk-crit-bg": "rgba(190, 18, 60, 0.26)",
                "--risk-crit-border": "rgba(251, 113, 133, 0.7)",
                "--risk-crit-text": "#fecdd3",
                "--urgent-bg": "linear-gradient(135deg, rgba(127, 29, 29, 0.45), rgba(16, 12, 46, 0.94))",
                "--urgent-border": "rgba(248, 113, 113, 0.45)",
                "--urgent-title": "#fecaca",
                "--urgent-chip-bg": "rgba(16, 12, 46, 0.88)"
            }
        }
    };

    function applyTheme(key) {
        const safeKey = THEMES[key] ? key : "crystal_white_blue";
        const theme = THEMES[safeKey];
        const root = document.documentElement;
        root.dataset.themeMode = theme.mode;
        root.dataset.theme = safeKey;

        Object.entries(theme.vars).forEach(([prop, val]) => {
            root.style.setProperty(prop, val);
        });

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute("content", theme.vars["--bg-deep"]);

        window.DST_ACTIVE_THEME = {
            key: safeKey,
            mode: theme.mode,
            particle: theme.particle,
            secondary: theme.secondary
        };

        try {
            window.localStorage.setItem(STORAGE_KEY, safeKey);
        } catch {
            // Ignore storage restrictions
        }

        document.querySelectorAll("[data-theme-pick]").forEach(btn => {
            const active = btn.dataset.themePick === safeKey;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });
    }

    function createOptionBtn(key, t, popover, toggleBtn) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "theme-option-btn";
        item.dataset.themePick = key;

        const dot = document.createElement("span");
        dot.className = "theme-swatch";
        dot.style.background = t.swatch;

        const label = document.createElement("span");
        label.textContent = t.label;

        item.append(dot, label);
        item.addEventListener("click", () => {
            applyTheme(key);
            popover.hidden = true;
            toggleBtn.setAttribute("aria-expanded", "false");
        });
        return item;
    }

    function buildThemeControl() {
        const actions = document.querySelector(".header-actions");
        if (!actions) return;

        const wrap = document.createElement("div");
        wrap.className = "theme-picker-wrap";

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.id = "theme-toggle-btn";
        toggleBtn.className = "btn-ghost theme-toggle-btn";
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.textContent = "Themes";

        const popover = document.createElement("div");
        popover.id = "theme-popover";
        popover.className = "theme-popover";
        popover.hidden = true;
        popover.setAttribute("role", "dialog");
        popover.setAttribute("aria-label", "Select website crystal theme");

        const entries = Object.entries(THEMES);

        const lightTitle = document.createElement("div");
        lightTitle.className = "theme-popover-title";
        lightTitle.textContent = "Light Crystal Themes (6)";
        popover.appendChild(lightTitle);

        const lightGrid = document.createElement("div");
        lightGrid.className = "theme-grid";
        entries.filter(([, t]) => t.mode === "light").forEach(([key, t]) => {
            lightGrid.appendChild(createOptionBtn(key, t, popover, toggleBtn));
        });
        popover.appendChild(lightGrid);

        const darkTitle = document.createElement("div");
        darkTitle.className = "theme-popover-title";
        darkTitle.style.marginTop = "8px";
        darkTitle.textContent = "Dark Crystal Themes (4)";
        popover.appendChild(darkTitle);

        const darkGrid = document.createElement("div");
        darkGrid.className = "theme-grid";
        entries.filter(([, t]) => t.mode === "dark").forEach(([key, t]) => {
            darkGrid.appendChild(createOptionBtn(key, t, popover, toggleBtn));
        });
        popover.appendChild(darkGrid);

        toggleBtn.addEventListener("click", e => {
            e.stopPropagation();
            const willOpen = popover.hidden;
            popover.hidden = !willOpen;
            toggleBtn.setAttribute("aria-expanded", String(willOpen));
        });

        document.addEventListener("click", e => {
            if (!wrap.contains(e.target) && !popover.hidden) {
                popover.hidden = true;
                toggleBtn.setAttribute("aria-expanded", "false");
            }
        });

        wrap.append(toggleBtn, popover);
        actions.insertBefore(wrap, actions.firstChild);
    }

    let saved = "crystal_white_blue";
    try {
        saved = window.localStorage.getItem(STORAGE_KEY) || "crystal_white_blue";
    } catch {
        saved = "crystal_white_blue";
    }

    document.addEventListener("DOMContentLoaded", () => {
        buildThemeControl();
        applyTheme(saved);
    });

    applyTheme(saved);
})();
