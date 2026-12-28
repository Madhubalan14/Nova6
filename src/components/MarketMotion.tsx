"use client";
import { useState } from "react";
import { Pause, Play, TrendingDown, TrendingUp } from "lucide-react";

const bars = [
  22, 42, 34, 65, 86, 70, 99, 126, 106, 154, 135, 114, 125, 92, 66, 80, 48, 26,
];

export default function MarketMotion() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      className="market"
      data-paused={paused}
      aria-label="Bull and bear markets"
    >
      <div className="wrap">
        <div className="marketTitle">
          <h2>Bull &amp; bear markets</h2>
          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
        <svg
          viewBox="0 0 900 222"
          role="img"
          aria-label="Illustration of a green bull facing a red bear across rising and falling bars"
        >
          <defs>
            {["#50ffce", "#ff8393"].map((color, i) => (
              <linearGradient key={color} id={"market" + i} x2="0" y2="1">
                <stop stopColor={color} />
                <stop offset="1" stopColor={i ? "#a72a56" : "#006b73"} />
              </linearGradient>
            ))}
          </defs>
          <path
            d="M216 50H684M216 100H684M216 150H684M216 200H684"
            stroke="#ffffff30"
            strokeDasharray="4 6"
          />
          {bars.map((height, i) => (
            <rect
              key={i}
              x={230 + i * 25}
              y={200 - height}
              width="15"
              height={height}
              rx="3"
              fill={i < 10 ? "url(#market0)" : "url(#market1)"}
              style={{ animationDelay: i * 0.13 + "s" }}
            />
          ))}
          <g className="animal bull" fill="url(#market0)">
            <path d="M4 196L21 109 63 56 113 48 152 69 176 117 208 147 198 168 159 174 127 149 113 202 80 176 48 204Z" />
            <path
              d="M111 81Q51 68 46 9Q67 46 128 49L152 69Q198 71 210 19Q221 80 165 99Z"
              fill="#acffea"
            />
            <path
              d="M4 196L63 56 78 116 113 202 48 166ZM78 116L111 81 127 149ZM159 174L174 145 208 147 198 168Z"
              fill="#003945"
              opacity=".65"
            />
            <path
              d="M115 101L70 82 90 109ZM130 107L158 115 150 124ZM183 153L196 152 192 160Z"
              fill="#05162d"
            />
            <path d="M136 111L151 116 148 119Z" fill="white" />
          </g>
          <g className="animal bear" fill="url(#market1)">
            <path d="M894 202L878 91 849 44 811 28 765 43 729 76 717 114 690 137 697 160 726 169 754 153 733 180 764 191 794 167 815 205 848 184Z" />
            <path d="M751 62Q726 20 767 28L784 45M797 69Q801 14 840 48L831 79Z" />
            <path
              d="M803 64Q811 34 830 51L822 67ZM894 202L849 44 833 116 794 167 848 151ZM833 116L786 91 754 153ZM690 137L730 129 754 153 726 169 697 160Z"
              fill="#711a42"
              opacity=".7"
            />
            <path
              d="M690 137L711 134 705 148 694 149ZM735 105L766 91 746 111ZM711 156L754 145 733 163Z"
              fill="#09152d"
            />
            <path d="M740 105L757 98 745 108Z" fill="white" />
          </g>
        </svg>
        <div className="marketKey">
          <span>
            <TrendingUp />
            Bull · Rising prices
          </span>
          <small>Illustrative chart</small>
          <span>
            <TrendingDown />
            Bear · Falling prices
          </span>
        </div>
      </div>
    </section>
  );
}
