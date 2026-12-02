// The folder this app lives in on the main website: https://www.vpcommerce.tech/reelstage
// Used by the build (vite.config.ts, react-router.config.ts) and by server.mjs. Change it only together with
// SHOPIFY_APP_URL in Coolify, application_url in shopify.app.toml and the URLs in the Meta app.
export const BASE_PATH = (process.env.BASE_PATH || "").trim().replace(/\/$/, "") || "/reelstage";
