import { ExternalLink, CircleChevronRight } from "lucide-react";
import guides from "../content/guides.json";
import examples from "../content/examples.json";
import { Lightbulb, BookOpenCheck, Compass } from "lucide-react";
import references from "../config/references.json";
import { find } from "../config/site";
export default function Guide({ path }: { path: string }) {
  const guide = guides[path as keyof typeof guides];
  if (!guide) return null;
  const example = examples[path as keyof typeof examples];
  const category = path.split("/")[0];
  const related =
    category === "learn"
      ? [
          "learn/stock-market-basics",
          "learn/investing",
          "learn/trading",
          "calculators/sip",
          "glossary",
        ]
      : category === "calculators" || path === "pricing"
        ? [
            "pricing",
            "calculators/brokerage",
            "calculators/sip",
            "learn/investing",
          ]
        : category === "trade"
          ? ["learn/trading", "calculators/margin", "calculators/brokerage"]
          : category === "invest"
            ? [
                "learn/investing",
                "calculators/sip",
                "calculators/stock-average",
              ]
            : category === "platforms"
              ? ["platforms", "learn/trading", "support", "investor-awareness"]
              : [
                    "about-us",
                    "leadership",
                    "careers",
                    "partner-with-us",
                  ].includes(path)
                ? [
                    "about-us",
                    "leadership",
                    "careers",
                    "partner-with-us",
                    "contact-us",
                  ]
                : [
                    "support",
                    "contact-us",
                    "downloads",
                    "investor-grievance",
                    "important-links",
                  ];
  return (
    <div className="guide">
      <div className="guideText">
        {guide.sections.map(([heading, p], i) => (
          <div key={heading}>
            <span className="lessonNumber">0{i + 1}</span>
            <h2>{heading}</h2>
            <p>{p}</p>
            {example?.[2 * i] && (
              <div className="worked">
                <h3>
                  <Lightbulb size={20} />
                  {example[2 * i]}
                </h3>
                <p>{example[2 * i + 1]}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <aside>
        {guide.sources.length > 0 && (
          <>
            <h3>
              <BookOpenCheck size={20} /> Official resources
            </h3>
            {guide.sources.map((k) => {
              const [label, url] = references[k as keyof typeof references];
              return (
                <a key={k} href={url} target="_blank" rel="noopener noreferrer">
                  {label} <ExternalLink size={16} />
                </a>
              );
            })}
          </>
        )}
        <h3>
          <Compass size={20} /> Explore next
        </h3>
        {related
          .filter((k) => k !== path && find(k))
          .map((k) => (
            <a key={k} href={"/" + k}>
              {find(k)![1]} <CircleChevronRight size={17} />
            </a>
          ))}
      </aside>
    </div>
  );
}
