"use client";
import { useState } from "react";
import { ChartSpline, TrendingUp, TrendingDown } from "lucide-react";

const periods = [
  {
    label: "1W",
    range: "Last week",
    change: "−0.82%",
    points: [40, 32, 36, 20, 26, 23, 39, 48, 32, 45, 53, 47, 65, 60, 72, 64],
  },
  {
    label: "1M",
    range: "Last month",
    change: "+2.48%",
    points: [
      102, 94, 99, 72, 78, 70, 87, 81, 83, 60, 68, 49, 57, 43, 54, 76, 70, 73,
      61, 41, 46, 28, 35, 22,
    ],
  },
  {
    label: "1Y",
    range: "Last year",
    change: "+8.16%",
    points: [
      118, 110, 116, 102, 108, 97, 86, 91, 81, 63, 68, 64, 77, 92, 86, 89, 67,
      72, 59, 44, 51, 40, 47, 25, 34, 19, 26, 12,
    ],
  },
];
export default function Portfolio() {
  const [index, select] = useState(1);
  const { range, change, points } = periods[index];
  const Trend = index === 0 ? TrendingDown : TrendingUp;
  const series = points.map((y, i) => ({
    x: (1000 * i) / (points.length - 1),
    y,
  }));
  const path = series
    .map(({ x, y }, i) => {
      if (!i) return "M0 " + y;
      const prev = series[i - 1];
      const mid = (prev.x + x) / 2;
      return "C" + mid + " " + prev.y + " " + mid + " " + y + " " + x + " " + y;
    })
    .join(" ");
  return (
    <figure className="horizon">
      <figcaption className="wrap">
        <div className="quote">
          <ChartSpline size={20} /> Sample portfolio <strong>₹8,42,650</strong>
          <span aria-live="polite" className={index === 0 ? "loss" : ""}>
            <Trend size={17} /> {change} <small>{range}</small>
          </span>
        </div>
        <div className="intervals" role="group" aria-label="Portfolio period">
          {periods.map(({ label, range }, i) => (
            <button
              key={label}
              title={range}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>
      <div className="plot">
        <svg
          viewBox="0 0 1000 158"
          preserveAspectRatio="none"
          role="img"
          aria-label={range + " sample portfolio change: " + change}
        >
          <defs>
            <linearGradient id="skyline" x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".33" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".01" />
            </linearGradient>
          </defs>
          <path d={path + " V158 H0Z"} fill="url(#skyline)" />
          <path
            key={range}
            className="trace"
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
          />
        </svg>
        <span
          className="lastPoint"
          style={{ top: (points[points.length - 1] / 158) * 100 + "%" }}
        />
      </div>
      <div className="holdings wrap">
        <span>
          Stocks <b>52%</b>
        </span>
        <span>
          Funds <b>29%</b>
        </span>
        <span>
          Bonds <b>19%</b>
        </span>
      </div>
    </figure>
  );
}
