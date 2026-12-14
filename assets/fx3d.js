"use strict";

/* DIGITAL SAFETY TOOLKIT - CYBERSECURITY 3D CANVAS + DATA PACKETS + TACTILE RIPPLES */

(() => {
    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getThemeColors() {
        const active = window.DST_ACTIVE_THEME || {};
        return {
            primary: active.particle || "0, 102, 255",
            secondary: active.secondary || "14, 165, 233",
            isLight: active.mode !== "dark"
        };
    }

    function init3DCanvas() {
        const canvas = document.getElementById("bg-3d-canvas");
        if (!canvas || prefersReducedMotion) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animId = 0;
        let tick = 0;
        const pointer = { x: 0, y: 0, active: false };

        const NODE_COUNT = window.innerWidth < 640 ? 20 : 34;
        const nodes = [];
        const packets = [];
        const radarWaves = [0.15, 0.48, 0.82];
        const securityTags = ["SSL", "2FA", "HTTPS", "SHIELD", "SCAN", "SAFE"];

        // 3D Wireframe Shield + Crystal Polyhedron vertices
        const shieldVertices = [
            [0, -1.35, 0.15],
            [1.05, -0.75, 0.25],
            [0.88, 0.45, 0.2],
            [0, 1.38, 0.15],
            [-0.88, 0.45, 0.2],
            [-1.05, -0.75, 0.25],
            [0, 0, -0.55],
            [0, 0, 0.65]
        ];
        const shieldEdges = [
            [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
            [7, 0], [7, 1], [7, 2], [7, 3], [7, 4], [7, 5],
            [6, 0], [6, 2], [6, 3], [6, 4]
        ];

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function seedNodes() {
            nodes.length = 0;
            packets.length = 0;
            for (let i = 0; i < NODE_COUNT; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    z: 0.35 + Math.random() * 0.85,
                    vx: (Math.random() - 0.5) * 0.36,
                    vy: (Math.random() - 0.5) * 0.36,
                    r: 1.5 + Math.random() * 2,
                    tag: i % 5 === 0 ? securityTags[i % securityTags.length] : null
                });
            }
            for (let k = 0; k < 10; k++) {
                packets.push({
                    a: Math.floor(Math.random() * NODE_COUNT),
                    b: Math.floor(Math.random() * NODE_COUNT),
                    t: Math.random(),
                    speed: 0.006 + Math.random() * 0.008
                });
            }
        }

        function project3D(v, rx, ry, cx, cy, scale) {
            const [x0, y0, z0] = v;
            const cosY = Math.cos(ry), sinY = Math.sin(ry);
            const x1 = x0 * cosY - z0 * sinY;
            const z1 = x0 * sinY + z0 * cosY;

            const cosX = Math.cos(rx), sinX = Math.sin(rx);
            const y2 = y0 * cosX - z1 * sinX;
            const z2 = y0 * sinX + z1 * cosX;

            const fov = 4.2 / (4.2 + z2);
            return [cx + x1 * scale * fov, cy + y2 * scale * fov, fov];
        }

        function frame() {
            ctx.clearRect(0, 0, width, height);
            const colors = getThemeColors();
            tick += 0.01;

            const pxOffset = pointer.active ? (pointer.x - width / 2) * 0.015 : 0;
            const pyOffset = pointer.active ? (pointer.y - height / 2) * 0.015 : 0;

            // 1. Cyber Security Radar Pulse Rings (bottom-left + top-right)
            const radarX = width < 640 ? width * 0.5 : width * 0.82;
            const radarY = width < 640 ? 220 : 210;
            const maxR = width < 640 ? 150 : 230;

            for (let i = 0; i < radarWaves.length; i++) {
                radarWaves[i] = (radarWaves[i] + 0.0022) % 1;
                const progress = radarWaves[i];
                const radius = 24 + progress * maxR;
                const alpha = (1 - progress) * (colors.isLight ? 0.2 : 0.28);

                ctx.strokeStyle = `rgba(${colors.primary}, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.arc(radarX + pxOffset * 0.4, radarY + pyOffset * 0.4, radius, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Rotating radar sweep arc
            ctx.save();
            ctx.translate(radarX + pxOffset * 0.4, radarY + pyOffset * 0.4);
            ctx.rotate(tick * 1.1);
            ctx.strokeStyle = `rgba(${colors.secondary}, ${colors.isLight ? 0.24 : 0.34})`;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([8, 10]);
            ctx.beginPath();
            ctx.arc(0, 0, maxR * 0.62, 0, Math.PI * 1.3);
            ctx.stroke();
            ctx.restore();

            // 2. Cyber Mesh Nodes & Encrypted Data Packets
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx * n.z;
                n.y += n.vy * n.z;
                if (n.x < -20) n.x = width + 20;
                if (n.x > width + 20) n.x = -20;
                if (n.y < -20) n.y = height + 20;
                if (n.y > height + 20) n.y = -20;
            }

            const maxDist = window.innerWidth < 640 ? 115 : 160;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                const ax = a.x + pxOffset * a.z;
                const ay = a.y + pyOffset * a.z;

                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const bx = b.x + pxOffset * b.z;
                    const by = b.y + pyOffset * b.z;
                    const dist = Math.hypot(ax - bx, ay - by);
                    if (dist < maxDist) {
                        const baseAlpha = colors.isLight ? 0.16 : 0.24;
                        const alpha = (1 - dist / maxDist) * baseAlpha;
                        ctx.strokeStyle = `rgba(${colors.primary}, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(ax, ay);
                        ctx.lineTo(bx, by);
                        ctx.stroke();
                    }
                }

                ctx.fillStyle = a.z > 0.72
                    ? `rgba(${colors.primary}, ${colors.isLight ? 0.55 : 0.78})`
                    : `rgba(${colors.secondary}, ${colors.isLight ? 0.42 : 0.58})`;
                ctx.beginPath();
                ctx.arc(ax, ay, a.r * a.z, 0, Math.PI * 2);
                ctx.fill();

                if (a.tag) {
                    ctx.font = "700 10px 'DM Sans', sans-serif";
                    ctx.fillStyle = `rgba(${colors.primary}, ${colors.isLight ? 0.34 : 0.46})`;
                    ctx.fillText(a.tag, ax + 7, ay + 3);
                }
            }

            // Moving glowing data packets along node links
            packets.forEach(p => {
                p.t += p.speed;
                if (p.t >= 1) {
                    p.t = 0;
                    p.a = p.b;
                    p.b = Math.floor(Math.random() * nodes.length);
                }
                const na = nodes[p.a];
                const nb = nodes[p.b];
                if (!na || !nb) return;
                const px = (na.x + (nb.x - na.x) * p.t) + pxOffset * na.z;
                const py = (na.y + (nb.y - na.y) * p.t) + pyOffset * na.z;
                ctx.fillStyle = `rgba(${colors.secondary}, ${colors.isLight ? 0.75 : 0.92})`;
                ctx.beginPath();
                ctx.arc(px, py, 2.3, 0, Math.PI * 2);
                ctx.fill();
            });

            // 3. 3D Rotating Wireframe Cyber Shield
            const polyScale = width < 640 ? 48 : 82;
            const rx = 0.28 + Math.sin(tick * 0.8) * 0.22;
            const ry = tick * 0.95;
            const projected = shieldVertices.map(v =>
                project3D(v, rx, ry, radarX + pxOffset * 0.6, radarY + pyOffset * 0.6, polyScale)
            );

            ctx.strokeStyle = `rgba(${colors.primary}, ${colors.isLight ? 0.28 : 0.4})`;
            ctx.lineWidth = 1.4;
            shieldEdges.forEach(([i, j]) => {
                ctx.beginPath();
                ctx.moveTo(projected[i][0], projected[i][1]);
                ctx.lineTo(projected[j][0], projected[j][1]);
                ctx.stroke();
            });

            projected.forEach(([x, y, fov]) => {
                ctx.fillStyle = `rgba(${colors.secondary}, ${colors.isLight ? 0.65 : 0.9})`;
                ctx.beginPath();
                ctx.arc(x, y, 2.4 * fov, 0, Math.PI * 2);
                ctx.fill();
            });

            animId = window.requestAnimationFrame(frame);
        }

        resize();
        seedNodes();
        frame();

        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", e => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        }, { passive: true });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden && animId) {
                window.cancelAnimationFrame(animId);
                animId = 0;
            } else if (!document.hidden && !animId) {
                frame();
            }
        });
    }

    function init3DCardTilt() {
        const canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
        if (prefersReducedMotion || !canHover) return;

        document.querySelectorAll(".tool-card, .shield-stage").forEach(card => {
            card.addEventListener("pointermove", e => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rx = (0.5 - py) * 9;
                const ry = (px - 0.5) * 11;
                card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
                card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
                card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
                card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
            });
            card.addEventListener("pointerleave", () => {
                card.style.setProperty("--rx", "0deg");
                card.style.setProperty("--ry", "0deg");
            });
        });
    }

    function initTactileRipples() {
        if (prefersReducedMotion) return;
        document.addEventListener("pointerdown", e => {
            const btn = e.target.closest(".btn-primary, .btn-ghost, .pill-btn, .chat-chip-btn, .nav-tab, .theme-option-btn");
            if (!btn || btn.disabled) return;

            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 1.45;
            const ripple = document.createElement("span");
            ripple.className = "click-ripple";
            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            btn.appendChild(ripple);
            window.setTimeout(() => ripple.remove(), 520);
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        init3DCanvas();
        init3DCardTilt();
        initTactileRipples();
    });
})();
