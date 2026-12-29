import StaticLink from "../../components/StaticLink";
import { Journal, Share } from "../../components/Journal";
import Guide from "../../components/Guide";
import regions from "../../content/regions.json";
import Portfolio from "../../components/Portfolio";
import Goal from "../../components/Goal";
import {
  GraduationCap,
  ChartNoAxesCombined,
  MonitorSmartphone,
  Library,
  Layers,
  Building2,
  ChevronRight,
} from "lucide-react";
import MarketMotion from "../../components/MarketMotion";
import { ExternalLink, CircleChevronRight, MessagesSquare } from "lucide-react";
import Worksheet from "../../components/Worksheet";
import "../guide.css";

import { notFound } from "next/navigation";
import Image from "next/image";
import { readFile } from "node:fs/promises";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import {
  ArrowRight,
  Calculator,
  Headphones,
  BookOpen,
  ReceiptText,
} from "lucide-react";
import {
  find,
  alternatives,
  indexable,
  group,
  info,
  origin,
  pages,
  posts,
  account,
  preview,
  released,
} from "../../config/site";
import {
  Articles,
  Links,
  Steps,
  Tools,
  Pricing,
  FAQ,
  Json,
} from "../../components/Sections";
import Showcase from "../../components/Showcase";
import dynamic from "next/dynamic";
const Form = dynamic(() => import("../../components/Form"));
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ path: [] }, ...pages.map(([p]) => ({ path: p.split("/") }))];
}
export async function generateMetadata({ params }: Props) {
  const key = (await params).path?.join("/") || "",
    post = posts.find((p) => "blog/" + p.slug === key);
  const region = regions.find((r) => r.path === key);
  const searchTitles: Record<string, string> = {
    invest: "Equity investment, mutual funds and bonds in India",
    trade: "Online stock trading in India: orders, costs and risk",
    "invest/ipo": "IPO investment in India: applications and allotment",
    "invest/mutual-funds": "Mutual fund investment in India: costs and risks",
    "trade/intraday": "Intraday trading in India: costs and execution",
    "trade/futures-and-options":
      "Futures and options in India: exposure and settlement",
    "learn/stock-market-basics": "How the stock market in India works",
    "learn/investing": "Investment education: goals and portfolio overlap",
    calculators: "Financial calculators for Indian investors",
    "open-demat-account": "Demat account opening: documents and costs",
  };
  const title = key
      ? (post?.metaTitle || searchTitles[key] || find(key)?.[1]) + " | Nova 6"
      : "Nova6 | Stock Market, Investing & Trading Tools in India",
    description =
      find(key)?.[2] ||
      "Explore Nova6 for Indian stock market education, investment insights, trading guides and financial calculators for investors across Chennai and India.",
    url = origin + "/" + key,
    images = ["/social.png"];
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternatives(key) },
    robots: { index: indexable(key), follow: indexable(key) },
    openGraph: {
      title,
      description,
      url,
      images,
      siteName: info.brand,
      locale: region?.language.replace("-", "_") || "en_IN",
      type: post ? ("article" as const) : ("website" as const),
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
function Home() {
  const products = [
      ...group("invest"),
      ...group("trade").filter(
        (r) => !["trade/intraday", "trade/equity"].includes(r[0]),
      ),
    ],
    screens = group("platforms").filter((r) => r[0] !== "platforms/api");
  return (
    <>
      <Json
        data={{
          "@graph": [
            {
              "@type": "Organization",
              "@id": origin + "/#organization",
              name: info.brand,
              alternateName: "Nova6",
              url: origin,
              logo: origin + "/nova6-logo.png",
            },
            {
              "@type": "WebSite",
              "@id": origin + "/#website",
              publisher: { "@id": origin + "/#organization" },
              name: info.brand,
              alternateName: "Nova6",
              url: origin,
            },
          ],
        }}
      />
      <div className="skyHero">
        <div className="skyIntro wrap">
          <h1>
            Invest with <em>clarity.</em>
            <br /> Trade with <em>confidence.</em>
          </h1>
          <p>
            Explore India’s stock market, compare investments and work out your
            costs.
          </p>
          <div className="buttons">
            {!account && find("calculators") && (
              <StaticLink href="/calculators" className="btn">
                Try the calculators <Calculator size={18} />
              </StaticLink>
            )}
            {account && (
              <a className="btn" href={account}>
                Open Demat Account <ArrowRight size={19} />
              </a>
            )}
            {find("invest") && (
              <StaticLink className="discover" href="/invest">
                Explore investments <ArrowRight size={17} />
              </StaticLink>
            )}
          </div>
        </div>
        <Portfolio />
      </div>
      <div className="strip">
        <div className="wrap">
          {[
            find("pricing") ? "pricing" : "downloads",
            "calculators",
            "learn",
            find("support") ? "support" : "faqs",
          ].map((p, i) => {
            const Icon = [ReceiptText, Calculator, BookOpen, Headphones][i];
            return (
              find(p) && (
                <a key={p} href={"/" + p}>
                  <Icon />
                  <div>
                    {
                      [
                        find("pricing")
                          ? "Pricing & charges"
                          : "Investor downloads",
                        "Financial calculators",
                        "Knowledge centre",
                        find("support")
                          ? "Customer support"
                          : "Common questions",
                      ][i]
                    }
                    <small>
                      {
                        [
                          find("pricing")
                            ? "Review cost categories"
                            : "Read official guides",
                          "Plan with your numbers",
                          "Learn market basics",
                          find("support") ? "Get in touch" : "Find answers",
                        ][i]
                      }
                    </small>
                  </div>
                </a>
              )
            );
          })}
        </div>
      </div>
      <MarketMotion />{" "}
      <div className="wrap principles">
        <div>
          <Calculator /> <strong>Private calculations</strong>
          <p>Test a budget without sending your figures to a server.</p>
        </div>
        <div>
          <BookOpen /> <strong>Check the source</strong>
          <p>
            Follow references to investor materials from SEBI and the exchanges.
          </p>
        </div>
        <div>
          <ChartNoAxesCombined /> <strong>Examples, not forecasts</strong>
          <p>Explore hypothetical prices and costs with no account required.</p>
        </div>
      </div>
      {products.length > 0 && (
        <section className="wrap">
          <div className="eyebrow">Investments</div>
          <h2>One place for your investment journey.</h2>
          <Links rows={products} />
        </section>
      )}
      {screens.length > 0 && (
        <div className="tint">
          <section className="wrap">
            <Showcase items={screens} />
          </section>
        </div>
      )}
      {find("pricing") && (
        <section className="wrap">
          <h2>Know what you pay.</h2>
          <Pricing />
        </section>
      )}
      <div className="dark">
        <section className="wrap split">
          <div>
            <div className="eyebrow">Why Nova 6</div>
            <h2>Start with a question, not a trade.</h2>
          </div>
          <p>
            What are you buying? How much could it cost? What happens if the
            price falls? Explore each product alongside its risks, then test
            your assumptions with your own numbers.
          </p>
        </section>
      </div>
      {find("calculators") && (
        <section className="wrap">
          <h2>Financial calculators</h2>
          <Tools />
        </section>
      )}
      {find("open-demat-account") && (
        <div className="tint">
          <section className="wrap">
            <h2>Start your investment journey.</h2>
            <Steps />
          </section>
        </div>
      )}
      {!posts.length && find("learn") && (
        <section className="wrap">
          <h2>From the knowledge centre</h2>
          <Links rows={group("learn")} />
        </section>
      )}
      {posts.length > 0 && (
        <section className="wrap">
          <h2>From the knowledge centre</h2>
          <Articles limit={6} />
        </section>
      )}
      {find("partner-with-us") && (
        <section className="wrap split partnership">
          <div>
            <div className="eyebrow">Business enquiries</div>
            <h2>Partner with Nova 6</h2>
          </div>
          <div>
            <p>
              Have an investor education project in mind? Describe the audience,
              the resources you can offer and the role you would like Nova 6 to
              play.
            </p>
            <StaticLink className="outline" href="/partner-with-us">
              Explore partnerships <CircleChevronRight size={18} />
            </StaticLink>
          </div>
        </section>
      )}
      {find("faqs") && (
        <section className="wrap">
          <h2>Frequently asked questions</h2>
          <FAQ />
        </section>
      )}
      <div className="dark">
        <section className="wrap">
          <h2>Take your next step with Nova 6.</h2>
          <a className="btn" href={account || (find("learn") ? "/learn" : "/")}>
            {account ? "Open Demat Account" : "Explore the knowledge centre"}{" "}
            <ArrowRight size={18} />
          </a>
          {find("contact-us") && (
            <StaticLink href="/contact-us" className="contactLink">
              <MessagesSquare size={19} /> Contact us
            </StaticLink>
          )}
        </section>
      </div>
    </>
  );
}
export default async function Page({ params }: Props) {
  const path = (await params).path || [],
    key = path.join("/");
  if (!key) return <Home />;
  const row = find(key);
  if (!row) notFound();
  const region = regions.find((r) => r.path === key);
  const [, title, description, detail] = row,
    [root, slug] = path;
  const post = posts.find((p) => "blog/" + p.slug === key);
  const children = group(key),
    crumbs = [["", "Home"], ...(slug && find(root) ? [find(root)!] : []), row];
  const Body = post
    ? (
        await evaluate(
          await readFile("src/content/blog/" + post.slug + ".mdx", "utf8"),
          runtime,
        )
      ).default
    : null;
  const legal = [
    "privacy-policy",
    "terms-and-conditions",
    "disclaimer",
    "risk-disclosure",
    "investor-charter",
    "investor-grievance",
    "investor-awareness",
    "regulatory-disclosures",
    "policies",
    "complaints",
    "important-links",
  ].includes(key);
  const Icon =
    (
      {
        learn: GraduationCap,
        invest: Layers,
        trade: ChartNoAxesCombined,
        platforms: MonitorSmartphone,
        calculators: Calculator,
        pricing: ReceiptText,
        blog: BookOpen,
        glossary: Library,
        support: Headphones,
      } as Record<string, typeof Library>
    )[root] || Building2;
  return (
    <section className="wrap inner" data-section={root} lang={region?.language}>
      <nav aria-label="Breadcrumb">
        {crumbs.map(([p, n], i) =>
          i === crumbs.length - 1 ? (
            <span key={p}>{n}</span>
          ) : (
            <a key={p} href={"/" + p}>
              {n} <ChevronRight size={14} />
            </a>
          ),
        )}
      </nav>
      <Json
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([p, name], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: origin + "/" + p,
          })),
        }}
      />
      <div className="topicHero">
        <div>
          <div className="topicLabel">
            <Icon size={21} />{" "}
            {slug && find(root) ? find(root)![1] : info.brand}
          </div>
          <h1>{title}</h1>
          {!post && <p className="intro">{description}</p>}
        </div>
        {key === "learn/investing" ? (
          <Goal />
        ) : (
          <Icon className="topicArt" aria-hidden strokeWidth={1.2} />
        )}
      </div>
      {region && (
        <>
          <nav aria-label="Languages" className="resources">
            {regions.map((r) => (
              <a
                key={r.path}
                href={"/" + r.path}
                lang={r.language}
                hrefLang={r.language}
                aria-current={r.path === key ? "page" : undefined}
              >
                {r.label}
              </a>
            ))}
          </nav>
          <Json
            data={{
              "@type": "WebPage",
              name: title,
              url: origin + "/" + key,
              inLanguage: region.language,
              spatialCoverage: {
                "@type": "City",
                name: "Chennai",
                containedInPlace: { "@type": "State", name: "Tamil Nadu" },
              },
              isPartOf: { "@id": origin + "/#website" },
            }}
          />
          <div className="guide">
            <div className="guideText">
              {region.sections.map(([heading, body], i) => (
                <div key={heading}>
                  <span className="lessonNumber">0{i + 1}</span>
                  <h2>{heading}</h2>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <aside lang="en">
              <h3>Investor resources</h3>
              <a href="https://investor.sebi.gov.in/iematerial.html">
                SEBI investor education <ExternalLink size={16} />
              </a>
              {[
                "learn/investing",
                "calculators/sip",
                "calculators/brokerage",
                "investor-awareness",
                "learn/stock-market-basics",
              ]
                .filter(find)
                .map((k) => (
                  <a key={k} href={"/" + k}>
                    {find(k)![1]} <CircleChevronRight size={17} />
                  </a>
                ))}
            </aside>
          </div>
        </>
      )}
      {detail && (
        <>
          <h2>Before you decide</h2>
          <p>{detail}</p>
        </>
      )}
      {root === "calculators" && ["brokerage", "margin"].includes(slug) && (
        <Worksheet margin={slug === "margin"} />
      )}
      {post && Body && (
        <article>
          <small>
            {post.category} · {post.published || "Draft — awaiting review"} ·{" "}
            {post.minutes} min read
          </small>
          <p>
            {post.author && "By " + post.author}{" "}
            {post.reviewer && " · Reviewed by " + post.reviewer}{" "}
            {post.updated && " · Updated " + post.updated}
          </p>
          {post.status === "published" && <Share />}
          <Image
            width={800}
            height={380}
            src={post.image.replace(".svg", ".webp")}
            alt={post.title + " — article illustration"}
          />
          <strong>On this page</strong>
          {post.headings.map((h, i) => (
            <a key={h} href={"#part" + i}>
              {h}
            </a>
          ))}
          <Body
            components={{
              h2: ({ children }) => (
                <h2 id={"part" + post.headings.indexOf(String(children))}>
                  {children}
                </h2>
              ),
            }}
          />
          {post.references.map((u) => (
            <a key={u} href={u}>
              Further reading: {new URL(u).hostname} <ExternalLink size={16} />
            </a>
          ))}
          <Json
            data={{
              "@type": ["Article", "BlogPosting"],
              headline: title,
              image: origin + post.image,
              datePublished: post.published || undefined,
              dateModified: post.updated || undefined,
              author: post.author
                ? { "@type": "Person", name: post.author }
                : undefined,
              description: post.description,
              mainEntityOfPage: origin + "/" + key,
              publisher: { "@type": "Organization", name: info.brand },
            }}
          />
          {posts.length > 1 && <h2>Related articles</h2>}
          <Articles limit={2} except={slug} />
        </article>
      )}
      {key === "blog" && (
        <Journal
          items={posts.map(({ category, title, description }) => ({
            category,
            title,
            description,
          }))}
        >
          <Articles limit={posts.length} />
        </Journal>
      )}
      {key === "pricing" && <Pricing />}
      {key === "faqs" && <FAQ />}
      {key === "open-demat-account" && <Steps />}
      {root === "calculators" && !["brokerage", "margin"].includes(slug) && (
        <Tools initial={slug} />
      )}
      {root === "platforms" && slug && slug !== "api" && (
        <figure>
          <Image
            width={680}
            height={510}
            src={
              "/illustrations/" +
              (slug === "desktop" ? "dashboard" : slug) +
              ".svg"
            }
            alt={
              title +
              " sample interface showing market data and portfolio holdings"
            }
          />
          <figcaption>Demo · Sample data</figcaption>
        </figure>
      )}
      {children.length > 0 && !["blog", "calculators"].includes(key) && (
        <Links rows={children} />
      )}
      {["contact-us", "careers", "partner-with-us", "support"].includes(key) &&
        (preview ? (
          <Form
            topic={
              key === "careers"
                ? "Careers"
                : key === "partner-with-us"
                  ? "Partnership"
                  : key === "support"
                    ? "Support"
                    : "Account opening"
            }
          />
        ) : (
          <p>
            Contact {info.brand}:{" "}
            <a href={"mailto:" + info.email}>{info.email}</a>
          </p>
        ))}
      <Guide path={key} />
      {legal && (
        <div className="resources">
          {Object.entries({
            SEBI: "https://www.sebi.gov.in/",
            SCORES: "https://scores.sebi.gov.in/",
            "SMART ODR": "https://smartodr.in/",
            NSE: "https://www.nseindia.com/",
            BSE: "https://www.bseindia.com/",
          }).map(([n, u]) => (
            <a key={u} href={u}>
              {n} <ExternalLink size={16} />
            </a>
          ))}
          <p>
            {released && info.grievanceOfficer}{" "}
            {released && info.grievanceEmail}
          </p>
        </div>
      )}
      {released &&
        key === "regulatory-disclosures" &&
        Object.entries(info).map(([k, v]) =>
          typeof v === "string" && v ? (
            <p key={k}>
              {k}: {v}
            </p>
          ) : null,
        )}
      <div className="resources">
        {[
          "invest",
          "calculators/sip",
          "chennai",
          "learn",
          "blog",
          "contact-us",
          "open-demat-account",
        ]
          .filter((k) => k !== key && find(k))
          .map((k) => (
            <a key={k} href={"/" + k}>
              {find(k)![1]} <CircleChevronRight size={17} />
            </a>
          ))}
      </div>
    </section>
  );
}
