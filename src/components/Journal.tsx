"use client";
import { useState, type ReactNode } from "react";
import { Search, Share2 } from "lucide-react";
export function Journal({
  items,
  children,
}: {
  items: { category: string; title: string; description: string }[];
  children: ReactNode;
}) {
  const [term, search] = useState(""),
    [category, select] = useState("");
  const hidden = items.flatMap((p, i) =>
    (category && p.category !== category) ||
    ![p.title, p.category, p.description]
      .join(" ")
      .toLowerCase()
      .includes(term.toLowerCase().trim())
      ? [i + 1]
      : [],
  );
  return (
    <div className="journal">
      <div className="searchRow">
        <label>
          <Search size={18} /> Search articles
          <input
            type="search"
            value={term}
            onChange={(e) => search(e.target.value)}
            placeholder="Try IPO or Demat"
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(e) => select(e.target.value)}>
            <option value="">All topics</option>
            {Array.from(new Set(items.map((p) => p.category))).map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {hidden.length === items.length
          ? "No matches. Try a different topic or search."
          : items.length - hidden.length + " articles"}
      </p>
      {hidden.length > 0 && (
        <style>
          {hidden
            .map(
              (i) => ".journal .articles>a:nth-child(" + i + "){display:none}",
            )
            .join("")}
        </style>
      )}
      {children}
    </div>
  );
}
export function Share() {
  const [message, set] = useState("");
  return (
    <div className="share">
      <button
        type="button"
        onClick={async () => {
          const url = location.href.split("#")[0];
          try {
            if (navigator.share)
              await navigator.share({ title: document.title, url });
            else {
              await navigator.clipboard.writeText(url);
              set("Link copied");
            }
          } catch (e) {
            if (!(e instanceof Error && e.name === "AbortError"))
              set("Copy the address from your browser to share.");
          }
        }}
      >
        <Share2 size={17} /> Share article
      </button>{" "}
      <small role="status">{message}</small>
    </div>
  );
}
