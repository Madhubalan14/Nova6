import rows from "./pages.json";
import regions from "../content/regions.json";
import data from "./compliance.json";
import content from "../content/posts.json";
export const preview =
    process.env.NODE_ENV === "development" &&
    process.env.PUBLIC_RELEASE !== "true",
  origin = "https://nova6.in",
  released = process.env.PUBLIC_RELEASE === "true" && data.approved,
  info =
    preview || released
      ? data
      : {
          ...data,
          onboarding: "",
          email: "",
          phone: "",
          legalName: "",
          address: "",
          social: {},
        };
const educational =
  /^(invest|trade|learn|calculators|glossary|faqs|downloads|investor-awareness|important-links|risk-disclosure|disclaimer)(\/|$)/;
export const posts = content.filter(
  (p) =>
    preview ||
    (released &&
      (data.approvedRoutes as string[]).includes("blog") &&
      p.status === "published" &&
      p.published &&
      p.author &&
      p.reviewer &&
      p.updated),
);
export const pages = [
  ...rows,
  ...regions.map((r) => [r.path, r.title, r.description]),
  ...posts.map((p) => ["blog/" + p.slug, p.title, p.description]),
].filter(
  ([path]) =>
    preview ||
    (!released && regions.some((r) => r.path === path)) ||
    (!released && educational.test(path)) ||
    (released &&
      (data.approvedRoutes as string[]).includes(path) &&
      (path !== "blog" || posts.length > 0)) ||
    path.startsWith("blog/"),
);
export const find = (key: string) => pages.find(([path]) => key === path);
export const indexable = (key: string) =>
  process.env.NODE_ENV === "production" &&
  (key === "" || Boolean(find(key))) &&
  (released || (data.approvedRoutes as string[]).includes(key || "/"));
export function alternatives(key: string) {
  if (!regions.some((r) => r.path === key)) return;
  const published = regions.filter((r) => indexable(r.path));
  if (!indexable(key) || published.length < 2) return;
  return Object.fromEntries([
    ...published.map((r) => [r.language, origin + "/" + r.path]),
    ...(indexable("chennai") ? [["x-default", origin + "/chennai"]] : []),
  ]);
}
export const group = (key: string) =>
  pages.filter(([path]) => path.startsWith(key + "/"));
export const menus = [
  "invest",
  "trade",
  "platforms",
  "pricing",
  "calculators",
  "learn",
  "about-us",
]
  .filter(find)
  .map((k) => ({
    key: k,
    label:
      ({ learn: "Learn", "about-us": "About Us" } as Record<string, string>)[
        k
      ] || find(k)![1],
    items: (k === "learn"
      ? [
          "blog",
          "learn/stock-market-basics",
          "learn/investing",
          "learn/trading",
          "chennai",
          "faqs",
          "glossary",
        ]
      : k === "about-us"
        ? [
            "vision-and-mission",
            "leadership",
            "careers",
            "partner-with-us",
            "contact-us",
            "support",
            "investor-charter",
          ]
        : group(k).map((r) => r[0])
    )
      .filter(find)
      .map((x) => find(x)!),
  }));
export const account =
  info.onboarding || (find("open-demat-account") ? "/open-demat-account" : "");
export const faq = [
  [
    "What is a Demat account?",
    "It holds securities such as shares and bonds electronically through a depository participant.",
  ],
  [
    "How does a trading account work?",
    "It lets you send buy and sell orders through a broker. Executed trades are cleared and settled separately.",
  ],
  [
    "What documents are generally required?",
    "Typically PAN, proof of identity and address, and bank proof. Segment-specific documents may apply. Submit documents only on a verified portal.",
  ],
  [
    "What is brokerage?",
    "A fee charged by a broker for a transaction. Taxes, exchange and depository charges may be separate.",
  ],
  [
    "How can I apply for an IPO?",
    "Read the offer document, submit a bid through an eligible intermediary or bank and complete the funds block authorisation before the deadline. Allotment is not guaranteed.",
  ],
  ...(find("contact-us")
    ? [
        [
          "How do I contact Nova 6?",
          "Use the Contact Us page to check available channels. Never include passwords or codes.",
        ],
      ]
    : []),
  [
    "What are the risks of stock market investments?",
    "Business events, low liquidity and market movements can cause loss of capital. Leveraged positions may lose more than the initial margin.",
  ],
];
