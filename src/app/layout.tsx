import StaticLink from "../components/StaticLink";
import localFont from "next/font/local";
import "./style.css";
import "./theme.css";
import "./journal.css";
import { AtSign, MessagesSquare } from "lucide-react";
import { find } from "../config/site";
import Nav from "../components/Nav";
import Analytics from "../components/Analytics";
import { info, menus, pages, account, origin, released } from "../config/site";
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body",
});
const heading = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--heading",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
  variable: "--mono",
  preload: false,
});
export const metadata = {
  icons: { icon: "/nova6-logo.png", apple: "/nova6-logo.png" },
  metadataBase: new URL(origin),
  robots: { index: false, follow: false },
  verification: { google: "EHmHfvvX2RjOICOnC_BQfDG0OaFr9MsGxdxW_B3Fwd4" },
};
function Logo() {
  return (
    <StaticLink className="logo" href="/" aria-label="Nova 6">
      <span className="sr-only">Nova 6</span>
    </StaticLink>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  const { verified, ...address } = info.publicOffice;
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={[body.variable, heading.variable, mono.variable].join(" ")}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const mode=localStorage.getItem('nova-mode');if(mode==='dark'||mode==='light')document.documentElement.dataset.mode=mode}catch{}`,
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="wrap bar">
            <Logo />
            <Nav menus={menus} account={account} />
          </div>
        </header>
        <main id="main">{children}</main>
        {released &&
          info.SEBI &&
          verified &&
          Object.values(address).every(Boolean) && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FinancialService",
                  name: info.brand,
                  legalName: info.legalName,
                  url: origin,
                  address: {
                    "@type": "PostalAddress",
                    ...address,
                    addressCountry: "IN",
                  },
                  identifier: info.SEBI,
                }).replace(/</g, "\\u003c"),
              }}
            />
          )}
        <footer>
          <div className="wrap">
            <div className="footTop">
              <Logo />
              {find("contact-us") && (
                <StaticLink className="outline" href="/contact-us">
                  <MessagesSquare size={19} />
                  Contact us
                </StaticLink>
              )}
            </div>
            <div className="foot">
              {[
                ...menus.filter((m) => m.items.length),
                {
                  key: "legal",
                  label: "Investor information",
                  items: pages.filter(
                    ([p]) =>
                      (!p.includes("/") &&
                        !menus.some((m) => m.items.some((r) => r[0] === p))) ||
                      menus.some((m) => m.key === p),
                  ),
                },
              ].map((m) => (
                <div key={m.key}>
                  <strong>{m.label}</strong>
                  {m.items.map(([p, n]) => (
                    <a key={p} href={"/" + p}>
                      {n}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <p>
              {[info.legalName, info.address, info.email, info.phone]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {Object.entries(info.social as Record<string, string>).map(
              ([n, u]) => (
                <a className="profile" key={n} href={u}>
                  <AtSign size={16} />
                  {n}
                </a>
              ),
            )}
            <p>{info.risk}</p>
            <small>
              © {new Date().getFullYear()} {info.legalName || info.brand}. All
              rights reserved.
            </small>
            {process.env.NODE_ENV === "production" && <Analytics />}
          </div>
        </footer>
      </body>
    </html>
  );
}
