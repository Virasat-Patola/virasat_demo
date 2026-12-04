import type { LinksFunction, MetaFunction } from "react-router";
import { useLoaderData } from "react-router";
import { SiteHeader } from "../components/SiteHeader";

const NAME = "VP-ReelStage";
export const meta: MetaFunction = () => [{ title: `Terms of use – ${NAME}` }];

const UPDATED = "2 December 2026";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lora:wght@500;700&family=Inter:wght@400;500;600;700&display=swap" },
];

export const loader = () => ({
  contact: process.env.SUPPORT_EMAIL || "support@example.com",
  company: process.env.COMPANY_NAME || "Virasat Patola Emporium",
});

export default function Terms() {
  const { contact, company } = useLoaderData<typeof loader>();
  const h2 = { fontSize: 20, marginTop: 32 } as const;
  return (
    <div style={{ background: "#FBF7F2", minHeight: "100vh", color: "#2B1A1D" }}>
    <SiteHeader contact={contact} />
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px 48px", fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.65 }}>
      <h1 style={{ fontSize: 30, fontFamily: "Lora, Georgia, serif", color: "#4E1521", lineHeight: 1.25 }}>Terms of use – {NAME}</h1>
      <p>Last updated: {UPDATED}</p>
      <p>
        {NAME} (“the Application”) is provided by {company} (the “Application Developer”). By installing or using the Application you
        agree to these terms.
      </p>

      <h2 style={h2}>What the Application does</h2>
      <p>
        The Application lets a Shopify merchant connect their own Instagram professional account and show reels they choose on their own
        Shopify store, using a theme app block. The Application only reads the merchant’s own posts; it never posts or changes anything on
        Instagram.
      </p>

      <h2 style={h2}>Your responsibilities</h2>
      <ul>
        <li>Only connect an Instagram account and a Shopify store that you own or are authorised to manage.</li>
        <li>Only show reels you have the right to show, and follow Instagram’s and Shopify’s terms and policies.</li>
        <li>Fees charged by Shopify for plans or storage are your responsibility.</li>
      </ul>

      <h2 style={h2}>Disclaimer</h2>
      <p>
        The Application is provided by {company}. Meta Platforms, Inc. and its affiliates do not provide the Application and are not
        responsible for it. The Application is provided “as is”, without warranties of any kind. To the extent allowed by law, the
        Application Developer is not liable for any loss arising from use of the Application, including reels that do not display.
      </p>

      <h2 style={h2}>Your data</h2>
      <p>
        How the Application uses data is described in the <a href={`${import.meta.env.BASE_URL}privacy`}>privacy policy</a>. You can disconnect Instagram at any
        time in the Application, and uninstalling it from Shopify removes your data as described there.
      </p>

      <h2 style={h2}>Changes and contact</h2>
      <p>
        These terms may be updated; the date above shows the latest version. Questions: <a href={`mailto:${contact}`}>{contact}</a>.
      </p>

      <p style={{ marginTop: 40, color: "#666", fontSize: 14 }}>
        Instagram is a trademark of Meta Platforms, Inc. VP-ReelStage uses Meta’s API, but is not endorsed or certified by Meta.
      </p>
      <p style={{ marginTop: 32 }}>
        <a href={import.meta.env.BASE_URL} style={{ color: "#661F2D", fontWeight: 600 }}>← Back to home page</a>
      </p>
    </main>
    </div>
  );
}
