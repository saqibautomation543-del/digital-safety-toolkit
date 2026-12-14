window.APP_CONFIG = {
    APP_NAME: "Digital Safety Toolkit",
    TAGLINE: "Your Safety Companion",

    // Auto-selects backend Gateway URL based on where the frontend is hosted:
    // - Local static server (:8000 / :8001) -> http(s)://hostname:5000
    // - Gateway / Tunnel (trycloudflare.com or port 5000) -> same origin
    // - GitHub Pages / Vercel / Custom Domain -> Railway Production Backend
    API_BASE_URL: (() => {
        const { protocol, hostname, port, origin } = window.location;
        if (port === "8000" || port === "8001") {
            return `${protocol}//${hostname}:5000`;
        }
        if (hostname === "127.0.0.1" || hostname === "localhost" || hostname.endsWith(".trycloudflare.com") || port === "5000") {
            return origin;
        }
        return "https://digital-safety-backend-production.up.railway.app";
    })(),

    API_TIMEOUT: 75000,
    DEBUG: false
};
