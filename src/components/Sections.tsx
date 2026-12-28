import StaticLink from "./StaticLink";
import feeGuide from "../config/feeGuide.json";

import Image from "next/image";
import {
  ChartCandlestick,
  CircleChevronRight,
  Layers,
  Flame,
  Coins,
  Globe,
  Landmark,
  BriefcaseBusiness,
  ArrowUpRight,
  ChartPie,
  Rocket,
} from "lucide-react";
import { faq, posts, find, group, account } from "../config/site";
import fees from "../config/pricing.json";
import Calculator from "./Calculator";
export function Links({ rows }: { rows: string[][] }) {
  return (
    <div className="links">
      {rows.map(([p, n, d], i) => {
        const Icon = [
          ChartCandlestick,
          ChartPie,
          Rocket,
          Layers,
          Landmark,
          BriefcaseBusiness,
          Flame,
          Globe,
          Coins,
        ][i % 9];
        return (
          <a key={p} href={"/" + p}>
            <Icon />
            <h3>{n}</h3>
            <p>{d.split(".")[0]}.</p>
            <span>
              Learn more <CircleChevronRight size={16} />
            </span>
          </a>
        );
      })}
    </div>
  );
}
export function Pricing() {
  return (
    <>
      {Object.values(fees).some((v) => !v) && (
        <p className="previewNotice">
          Use this checklist to compare charges. Nova 6 rates are not verified;
          request the signed tariff before opening an account.
        </p>
      )}
      <div className="fees">
        {Object.entries(fees).map(([k, v], i) => (
          <div key={k} className="feeNote">
            <strong>{k}</strong>
            {v || feeGuide[i]}
          </div>
        ))}
      </div>
      {find("calculators/brokerage") && (
        <StaticLink href="/calculators/brokerage">
          Brokerage worksheet <CircleChevronRight size={17} />
        </StaticLink>
      )}
    </>
  );
}
export function Tools({ initial }: { initial?: string }) {
  const keys = group("calculators")
    .map(([p]) => p.split("/")[1])
    .filter((k) => !["brokerage", "margin"].includes(k));
  return (
    <>
      {keys.length > 0 && (
        <Calculator initial={initial || keys[0]} choices={keys} />
      )}
      {!initial && <Links rows={group("calculators")} />}
    </>
  );
}
export function Steps() {
  return (
    <>
      <div className="steps">
        {[
          "Compare account charges",
          "Review required documents",
          "Continue on the verified portal",
        ].map((s, i) => (
          <h3 key={s}>
            <span>0{i + 1}</span>
            {s}
          </h3>
        ))}
      </div>
      <a
        className="btn"
        href={
          account.startsWith("/")
            ? find("contact-us")
              ? "/contact-us"
              : "/learn"
            : account
        }
      >
        {account.startsWith("/")
          ? "Enquire about opening an account"
          : "Open Demat Account"}{" "}
        <ArrowUpRight size={18} />
      </a>
    </>
  );
}
export function Articles({
  limit = posts.length,
  except = "",
}: {
  limit?: number;
  except?: string;
}) {
  return (
    <div className="articles">
      {posts
        .filter((p) => p.slug !== except)
        .slice(0, limit)
        .map((p) => (
          <a key={p.slug} href={"/blog/" + p.slug}>
            <picture>
              {p.image.endsWith(".svg") && (
                <source
                  type="image/avif"
                  srcSet={p.image.replace(".svg", ".avif")}
                />
              )}
              <Image
                width={400}
                height={190}
                src={p.image.replace(".svg", ".webp")}
                alt=""
              />
            </picture>
            <small>
              {p.category} · {p.published || "Draft"} · {p.minutes} min
            </small>
            <h3>{p.title}</h3>
          </a>
        ))}
    </div>
  );
}
export function FAQ() {
  return (
    <>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Json
        data={{
          "@type": "FAQPage",
          mainEntity: faq.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }}
      />
    </>
  );
}
export function Json({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
