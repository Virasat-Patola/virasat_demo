// The website header, shared by the home, privacy and terms pages.
// White and sticky: logo + name on the left, menu in the middle, "Contact us" button on the right.
// On phones the menu folds into a ☰ button (a <details> element, so it works without JavaScript).
// The app lives in a folder of www.vpcommerce.tech, so links start with that folder (BASE_URL ends with "/").
const B = import.meta.env.BASE_URL;
const LINKS: [string, string][] = [
  [`${B}#how`, "How it works"],
  [`${B}#features`, "Features"],
  [`${B}privacy`, "Privacy"],
  [`${B}terms`, "Terms"],
];

export function SiteHeader({ contact }: { contact?: string }) {
  const email = contact || "virasatpatola@gmail.com";
  return (
    <header className="vh">
      <style>{CSS}</style>
      <div className="vh-in">
        <a href={B} className="vh-brand" aria-label="VP-ReelStage, home page">
          <img src={`${B}logo-512.png`} alt="" width={44} height={44} />
          <span className="vh-name">
            <span className="vh-title">
              <b>VP</b>-ReelStage
            </span>
            <span className="vh-sub">Instagram reels for Shopify</span>
          </span>
        </a>

        <nav className="vh-nav" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="vh-cta" href={`mailto:${email}`}>
          Contact us
        </a>

        <details className="vh-menu">
          <summary aria-label="Menu">
            <span />
            <span />
            <span />
          </summary>
          <div className="vh-panel">
            <a href={B}>Home</a>
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a className="vh-cta vh-cta-block" href={`mailto:${email}`}>
              Contact us
            </a>
            <span className="vh-mail">{email}</span>
          </div>
        </details>
      </div>
    </header>
  );
}

const CSS = `
.vh{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:saturate(1.4) blur(8px);
  box-shadow:0 1px 0 #EADCCD,0 6px 18px rgba(78,21,33,.06);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#2B1A1D}
.vh-in{max-width:1120px;margin:0 auto;box-sizing:border-box;display:flex;align-items:center;gap:24px;
  padding:12px max(20px,env(safe-area-inset-right,0px)) 12px max(20px,env(safe-area-inset-left,0px))}
.vh .vh-brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;flex:none}
.vh-brand img{border-radius:50%;box-shadow:0 2px 8px rgba(102,31,45,.25)}
.vh-name{display:grid;line-height:1.1}
.vh-title{font-family:Lora,Georgia,serif;font-size:22px;font-weight:700;color:#4E1521}
.vh-title b{color:#661F2D}
.vh-sub{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#9A6B4F;font-weight:600;margin-top:3px}
.vh-nav{display:flex;gap:28px;margin:0 auto;font-size:14.5px;font-weight:500}
.vh .vh-nav a{color:#3A2A2D;text-decoration:none;padding:6px 0;border-bottom:2px solid transparent}
.vh .vh-nav a:hover{color:#661F2D;border-bottom-color:#E3A468}
.vh .vh-cta{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#661F2D;color:#fff;text-decoration:none;
  font-weight:600;font-size:14px;padding:10px 18px;border-radius:999px;box-shadow:0 4px 12px rgba(102,31,45,.25)}
.vh .vh-cta,.vh .vh-cta:hover,.vh .vh-cta:visited{color:#fff}
.vh .vh-cta:hover{background:#4E1521}
.vh a:focus-visible,.vh summary:focus-visible{outline:2px solid #E3A468;outline-offset:3px;border-radius:6px}
.vh-menu{display:none;margin-left:auto;position:relative}
.vh-menu summary{list-style:none;cursor:pointer;width:42px;height:42px;border-radius:10px;border:1px solid #EADCCD;display:grid;place-content:center;gap:5px}
.vh-menu summary::-webkit-details-marker{display:none}
.vh-menu summary span{display:block;width:20px;height:2px;background:#661F2D;border-radius:2px}
.vh-panel{position:absolute;right:0;top:52px;width:min(280px,calc(100vw - 40px));background:#fff;border:1px solid #EADCCD;border-radius:14px;
  box-shadow:0 14px 40px rgba(78,21,33,.16);padding:10px;display:grid;gap:2px}
.vh .vh-panel a:not(.vh-cta){color:#2B1A1D;text-decoration:none;padding:10px 12px;border-radius:8px;font-weight:500}
.vh .vh-panel a:not(.vh-cta):hover{background:#FBF2E8;color:#661F2D}
.vh-cta-block{margin-top:8px}
.vh-mail{font-size:12px;color:#8A7477;text-align:center;padding:6px 0 2px;overflow-wrap:anywhere}
@media (max-width:900px){.vh .vh-nav,.vh .vh-in>.vh-cta{display:none}.vh-menu{display:block}}
@media (max-width:380px){.vh-sub{display:none}}
`;
