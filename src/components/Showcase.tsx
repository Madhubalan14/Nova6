"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { CircleChevronRight } from "lucide-react";
export default function Showcase({ items }: { items: string[][] }) {
  const [i, set] = useState(0);
  const [url, title, d] = items[i];
  return (
    <div className="split">
      <div>
        <h2>A clearer view of the markets.</h2>
        <div className="tabs">
          {items.map(([p, n], j) => (
            <button key={p} aria-pressed={i === j} onClick={() => set(j)}>
              {n.split(" ")[0]}
            </button>
          ))}
        </div>
        <p>{d}</p>
        <a href={"/" + url}>
          Explore {title} <CircleChevronRight size={17} />
        </a>
      </div>
      <motion.figure
        key={url}
        initial={{ opacity: 0.65 }}
        animate={{ opacity: 1 }}
        className={"screen " + url.split("/")[1] + "View"}
      >
        <Image
          src={
            "/illustrations/" +
            (url === "platforms/desktop" ? "dashboard" : url.split("/")[1]) +
            ".svg"
          }
          width={680}
          height={510}
          alt="Sample watchlist and holdings"
        />
        <figcaption>Illustrative demo · Sample data</figcaption>
      </motion.figure>
    </div>
  );
}
