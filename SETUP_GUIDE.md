# ReelStage – setup guide

The app now runs on **Coolify (Hostinger VPS)** in a folder of the main website: **https://www.vpcommerce.tech/reelstage**
(`BASE_PATH` = `/reelstage`). The database stays on Neon. Never paste secrets into chat or commit them.
Sections 1–7 below are the original Render setup; for the move, follow **Moving to Coolify** first.

## Moving to Coolify (www.vpcommerce.tech/reelstage)
1. **Coolify → + New → Application → GitHub** → this repo, branch `main`, build pack **Dockerfile**, port **3000**.
   Domain `https://www.vpcommerce.tech` with path `/reelstage` (Advanced → path prefixes: keep paths as-is, like the other apps).
2. **Environment variables**: copy every value from Render, and change these two:
   - `BASE_PATH` = `/reelstage` (tick **available during build** and **at runtime**)
   - `SHOPIFY_APP_URL` = `https://www.vpcommerce.tech/reelstage`
   Keep `DATABASE_URL` (same Neon database) and **the same `TOKEN_ENCRYPTION_KEY`**, so saved Instagram logins keep working.
3. **Deploy**, then check `https://www.vpcommerce.tech/reelstage/privacy` opens.
4. **Shopify**: push the new addresses (application URL, login and webhooks) with
   `npx @shopify/cli@latest app deploy` and release the version.
5. **Meta app** (no new review needed):
   - **App settings → Basic**: App domain `www.vpcommerce.tech`; Privacy Policy URL `https://www.vpcommerce.tech/reelstage/privacy`.
   - **Facebook Login for Business → Settings**: add `https://www.vpcommerce.tech/reelstage/instagram/callback`
     (keep the Render one until the move is done); Deauthorize `…/reelstage/instagram/deauthorize`;
     Data deletion `…/reelstage/instagram/data-deletion`.
6. **cron-job.org** (if used): change the address to `https://www.vpcommerce.tech/reelstage/cron/sync?key=<CRON_SECRET>`.
7. Open the app in the test store, connect Instagram, re-save the reels (so their links use the new address), and check
   the store. Then switch off the Render service.

## 1. Shopify Partner app
1. partners.shopify.com → **Apps → Create app → Create app manually**, name **ReelStage**.
2. Copy the **Client ID** into `shopify.app.toml` → `client_id`, and commit.
3. Keep the **Client secret** for Render (step 3).

## 2. Neon database
1. neon.tech → new project **reelstage** (free).
2. Copy the connection string (postgresql://…) for Render.

## 3. Render web service
1. render.com → **New → Web Service** → this GitHub repo → **Docker**, free plan, name **reelstage**.
2. **Environment** (see `.env.example`):
   - `SHOPIFY_API_KEY` = Client ID, `SHOPIFY_API_SECRET` = Client secret
   - `SHOPIFY_APP_URL` = `https://reelstage.onrender.com` (your Render address)
   - `SCOPES` = `read_files,write_files,read_themes`
   - `DATABASE_URL` = Neon connection string
   - `META_APP_ID`, `META_APP_SECRET`, `META_LOGIN_CONFIG_ID` (step 4)
   - `TOKEN_ENCRYPTION_KEY` = a long random text (40+ characters). **Never change it later**, or saved Instagram logins stop working.
   - `SUPPORT_EMAIL`, `COMPANY_NAME` = shown on the privacy page.
   - Optional `CRON_SECRET` = any long random text. A free scheduler (e.g. cron-job.org) can then open `https://reelstage.onrender.com/cron/sync?key=<CRON_SECRET>` every 2 hours to renew Instagram video links for every store (and keep a free server awake).
3. Deploy. The first deploy also builds the app; if it fails, send the build log.

## 4. Meta app (Facebook Login for Business → Instagram)
1. developers.facebook.com → **Create App** → use case **Manage messaging & content on Instagram** → connect a **business portfolio** (required).
2. In the use case, choose **API setup with Facebook login** (new apps can't use "Instagram login").
3. Left menu **Facebook Login for Business → Configurations → Create configuration**:
   - Name `ReelStage login`, login variation **General**, token type **User access token**.
   - Assets: **Pages** and **Instagram accounts**.
   - Permissions: `instagram_basic`, `pages_show_list`, `pages_read_engagement`, `business_management`.
   - Copy the **Configuration ID** → Render `META_LOGIN_CONFIG_ID`.
4. **Facebook Login for Business → Settings**:
   - Valid OAuth Redirect URIs: `https://reelstage.onrender.com/instagram/callback`
   - Deauthorize callback URL: `https://reelstage.onrender.com/instagram/deauthorize`
   - Data deletion request URL: `https://reelstage.onrender.com/instagram/data-deletion`
5. **App settings → Basic**: copy **App ID** → `META_APP_ID`, **App secret** → `META_APP_SECRET`; set Privacy Policy URL `https://reelstage.onrender.com/privacy`; App domain `reelstage.onrender.com`.
6. **App roles → Roles**: add yourself / testers. Testers' Instagram must be Business or Creator and linked to a Facebook Page they manage.

## 5. Push the Shopify config and theme block
On your computer, in this repo (Node 22 + Shopify CLI installed):
```
npm install
shopify app config link     # choose "ReelStage"
shopify app deploy          # sends shopify.app.toml + the ReelStage reels theme block
```

## 6. Test on the dev store
Partner dashboard → ReelStage → **Test your app** → install on the dev store → Connect Instagram → tick reels → Save → **How to show reels → Add to home page** → Save in the theme editor.

## 7. Go public
1. **Meta App Review**: request **Advanced Access** for `instagram_basic`, `pages_show_list`, `pages_read_engagement` and `business_management`. Upload a screen recording of: installing the app, connecting Instagram, choosing reels, and the reels showing on the store. Complete **Business Verification** if asked. Then switch the Meta app to **Live**.
2. **Shopify App Store**: Partner dashboard → Distribution → **Public**. Fill the listing (name, description, screenshots, privacy URL, support email, pricing = Free) and submit for review.

Until Meta approves, only Instagram accounts added as testers can connect.

## Before submitting to the Shopify App Store
- **Hosting:** use a paid Render plan (Starter) for the public app. The free plan sleeps after 15 minutes and takes up to a minute to wake, and Shopify's reviewers reject apps that load slowly.
- **Test as a stranger:** install on a second dev store with a different Instagram tester account, uninstall, reinstall, and check everything still works.
- **Listing text and screenshots:** see `LISTING.md`.
- **Reviewer access:** Shopify's reviewer needs an Instagram account that can connect. Until Meta approves the app, give them a test Instagram account that is added as a tester (in the submission's testing instructions), or get Meta approval first.
