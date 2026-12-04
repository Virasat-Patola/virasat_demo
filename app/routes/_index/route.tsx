import { useEffect } from "react";
import type { LinksFunction, LoaderFunctionArgs, MetaFunction } from "react-router";
import { redirect, useLoaderData } from "react-router";
import { SiteHeader } from "../../components/SiteHeader";

const NAME = "VP-ReelStage";
const B = import.meta.env.BASE_URL;

export const meta: MetaFunction = () => [
  { title: `${NAME} – Instagram reels for your Shopify store` },
  {
    name: "description",
    content:
      "VP-ReelStage is a Shopify app by Virasat Patola Emporium. Connect your Instagram professional account, pick your reels and show them on your Shopify store in a video carousel.",
  },
];

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lora:wght@500;700&family=Inter:wght@400;500;600;700&display=swap" },
];

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  // Opened inside Shopify admin (or from the install flow): go to the app, not the website.
  if (["shop", "host", "id_token", "embedded", "hmac"].some((k) => url.searchParams.get(k))) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }
  return {
    company: process.env.COMPANY_NAME || "Virasat Patola Emporium",
    contact: process.env.SUPPORT_EMAIL || "",
  };
};

const STEPS: [string, string][] = [
  ["Install the app", "Add VP-ReelStage to your Shopify store."],
  ["Connect Instagram", "Log in on Meta’s own page and approve access. We never see your password."],
  ["Pick your reels", "Tick the reels you want, put them in order, and save."],
  ["Add the block", "One click opens your theme editor with the VP-ReelStage block ready to place on any page."],
  ["Match your brand", "Change the heading, card size, corners and autoplay in the theme editor, then save."],
];

const FEATURES: [string, string][] = [
  ["Centre-stage carousel", "The playing reel sits in the middle and moves on to the next when it ends, in a loop. Swipe, pause and sound controls work on phones."],
  ["You choose what shows", "Only the reels you tick appear, in the order you set. Add older reels by pasting their Instagram link."],
  ["Always working links", "Reels play from Instagram and VP-ReelStage keeps their links fresh. Or copy them into your own Shopify Files instead."],
  ["Any Online Store 2.0 theme", "A theme app block, so there is no code to edit and nothing left behind when you remove it."],
  ["Home or product pages", "Place the reels on your home page, product pages or any other page template."],
  ["Read-only on Instagram", "VP-ReelStage only reads your own posts. It never posts, comments or changes anything on Instagram."],
];

export default function Landing() {
  const { company, contact } = useLoaderData<typeof loader>();
  // Opened inside Shopify admin without the usual address details: show the app, not the website.
  useEffect(() => {
    if (window.top !== window.self) window.location.replace(`${B}app${window.location.search}`);
  }, []);
  return (
    <div className="vp">
      <style>{CSS}</style>

      <SiteHeader contact={contact} />

      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">{NAME} – Instagram reels for Shopify</p>
            <h1>Your Instagram reels, playing on your Shopify store.</h1>
            <p className="lead">
              Connect your Instagram professional account, pick the reels you want, and VP-ReelStage shows them on your store in a
              centre-stage video carousel that fits your theme.
            </p>
            <p className="maker">
              Made by <b>{company}</b>, a handloom business that sells on Shopify and shares its craft on Instagram.
            </p>
          </div>

          {/* Reels picked in the app, then shown on the store (illustration). */}
          <div className="flow" aria-label="Example: reels picked in the app are shown on the store">
            <div className="card">
              <div className="tag">Your Instagram reels</div>
              <div className="picks">
                <div className="pick"><i>✓</i></div>
                <div className="pick"><i>✓</i></div>
                <div className="pick"><i>✓</i></div>
                <div className="pick"><i /></div>
              </div>
              <div className="meta" style={{ marginTop: 10 }}>3 reels chosen</div>
            </div>
            <div className="arrow" aria-hidden="true">
              <img src={`${B}logo-512.png`} alt="" width={44} height={44} />
            </div>
            <div className="card">
              <div className="tag tag-draft">On your store</div>
              <div className="stage">
                <div className="reel side" />
                <div className="reel main" />
                <div className="reel side" />
              </div>
              <div className="storetitle">As seen on Instagram</div>
              <div className="meta">Plays by itself, then moves to the next reel</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="num">{i + 1}</span>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="features" className="wrap section">
        <h2>What VP-ReelStage does</h2>
        <div className="features">
          {FEATURES.map(([t, d]) => (
            <div key={t} className="feature">
              <b>{t}</b>
              <span>{d}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>What we access</h2>
            <ul className="plain">
              <li>Shopify: your store’s Files (only if you choose to copy reels there) and your theme, to check it can show the reels block.</li>
              <li>Instagram: your account name and your own posts (captions, video and thumbnail links), through Meta’s official login.</li>
              <li>No followers, messages or comments, and no customer details. We never see your passwords, and we never sell or share your data.</li>
            </ul>
          </div>
          <div className="maker-box">
            <img src="https://www.virasatpatola.com/cdn/shop/files/Untitled_design_10.png?v=1708061561" alt="Virasat Patola Emporium" width={72} height={72} />
            <div>
              <b>{company}</b>
              <a href="https://www.virasatpatola.com" target="_blank" rel="noopener noreferrer">virasatpatola.com</a>
              {contact ? <a href={`mailto:${contact}`}>{contact}</a> : null}
            </div>
          </div>
        </div>
      </section>

      <footer className="wrap foot">
        <p>
          <a href={`${B}privacy`}>Privacy policy</a> · <a href={`${B}terms`}>Terms of use</a>
          {contact ? (
            <>
              {" · "}Support: <a href={`mailto:${contact}`}>{contact}</a>
            </>
          ) : null}
        </p>
        <p>
          © {new Date().getFullYear()} {company}. {NAME} is a Shopify app.
        </p>
        <p>Instagram is a trademark of Meta Platforms, Inc. VP-ReelStage uses Meta’s API, but is not endorsed or certified by Meta.</p>
      </footer>
    </div>
  );
}

/* Virasat Patola's maroon and gold, with Lora for headings. Light page, like the main store. */
const CSS = `
.vp{--maroon:#661F2D;--maroon-deep:#4E1521;--gold:#E3A468;--gold-soft:#F6E3CC;--paper:#FBF7F2;--ink:#2B1A1D;--muted:#6E5C5F;--line:#EADCCD;
  font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--paper);min-height:100vh;line-height:1.55}
.vp *{box-sizing:border-box}
.vp a{color:var(--maroon)}
.vp a:focus-visible{outline:2px solid var(--maroon);outline-offset:2px}
.vp h1,.vp h2{font-family:Lora,Georgia,serif;text-wrap:balance;color:var(--maroon-deep)}
.vp h2{font-size:clamp(24px,3.2vw,30px);margin:0 0 20px}
.wrap{max-width:1120px;margin:0 auto;padding-left:max(20px,env(safe-area-inset-left,0px));padding-right:max(20px,env(safe-area-inset-right,0px))}
.hero{background:linear-gradient(180deg,var(--paper),#F3E7DA)}
.hero-in{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;padding-block:56px 64px}
.hero-copy{min-width:0}
.eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:700;color:var(--maroon);margin:0}
.vp h1{font-size:clamp(32px,4.6vw,50px);line-height:1.12;margin:12px 0 18px}
.lead{font-size:18px;color:#4a3a3d;margin:0;max-width:60ch}
.maker{font-size:14px;color:var(--muted);margin-top:18px}
.flow{display:grid;gap:12px;justify-items:center;min-width:0}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px;width:100%;max-width:420px;box-shadow:0 10px 30px rgba(102,31,45,.08)}
.tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:#EEF2EC;color:#2F5D3A}
.tag-draft{background:var(--gold-soft);color:var(--maroon)}
.picks{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
.pick{position:relative;aspect-ratio:9/14;border-radius:8px;background:linear-gradient(160deg,#C9858F,#661F2D)}
.pick:nth-child(2){background:linear-gradient(160deg,#E3A468,#9A4A2C)}
.pick:nth-child(3){background:linear-gradient(160deg,#7FA88A,#2E6B45)}
.pick:nth-child(4){background:linear-gradient(160deg,#B9A6C9,#5B3D73);opacity:.55}
.pick i{position:absolute;top:6px;right:6px;width:16px;height:16px;border-radius:4px;background:#fff;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:700;color:var(--maroon)}
.pick:nth-child(4) i{background:rgba(255,255,255,.6);color:transparent}
.arrow img{border-radius:50%;box-shadow:0 4px 14px rgba(102,31,45,.25)}
.stage{display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 8px}
.reel{aspect-ratio:9/16;border-radius:12px;background:linear-gradient(160deg,#E3A468,#9A4A2C)}
.reel.side{width:64px;opacity:.6;background:linear-gradient(160deg,#C9858F,#661F2D)}
.reel.side:last-child{background:linear-gradient(160deg,#7FA88A,#2E6B45)}
.reel.main{width:112px;display:grid;place-items:center;box-shadow:0 8px 22px rgba(102,31,45,.28)}
.reel.main::after{content:"";border-left:22px solid #fff;border-top:14px solid transparent;border-bottom:14px solid transparent;margin-left:6px}
.storetitle{font-family:Lora,Georgia,serif;font-weight:700;color:var(--maroon-deep);text-align:center;margin-top:10px}
.meta{font-size:13px;color:var(--muted);text-align:center}
.band{background:#fff;border-block:1px solid var(--line)}
.band>.wrap{padding-block:48px}
.section{padding-block:56px}
.steps{list-style:none;margin:0;padding:0;display:grid;gap:14px;grid-template-columns:repeat(5,1fr)}
.steps li{display:grid;gap:6px;align-content:start;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px;min-width:0}
.steps span{color:var(--muted);font-size:14px}
.num{width:30px;height:30px;border-radius:50%;background:var(--maroon);color:#fff!important;display:grid;place-items:center;font-weight:700;font-size:14px}
.features{display:grid;gap:14px;grid-template-columns:repeat(3,1fr)}
.feature{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;display:grid;gap:6px;align-content:start;min-width:0}
.feature b{font-family:Lora,Georgia,serif;font-size:18px;color:var(--maroon-deep)}
.feature span{color:#4a3a3d;font-size:14.5px}
.split{display:grid;grid-template-columns:1.4fr 1fr;gap:32px;align-items:start}
.plain{margin:0;padding-left:18px;color:#4a3a3d;display:grid;gap:6px}
.maker-box{display:flex;gap:16px;align-items:center;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:18px}
.maker-box img{border-radius:50%;flex:none}
.maker-box div{display:grid;gap:2px;min-width:0;overflow-wrap:anywhere}
.foot{padding-block:28px 40px;font-size:12.5px;color:var(--muted)}
.foot p{margin:0 0 6px}
@media (max-width:980px){.steps{grid-template-columns:repeat(2,1fr)}.features{grid-template-columns:repeat(2,1fr)}}
@media (max-width:760px){.hero-in{grid-template-columns:1fr;padding-block:36px 44px}.split{grid-template-columns:1fr}.features,.steps{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.vp *{transition:none!important}}
`;
