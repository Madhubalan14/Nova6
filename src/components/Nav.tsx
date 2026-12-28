"use client";
import StaticLink from "./StaticLink";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Moon,
  Sun,
  CircleChevronRight,
} from "lucide-react";
export default function Nav({
  menus,
  account,
}: {
  menus: { label: string; key: string; items: string[][] }[];
  account: string;
}) {
  const [open, set] = useState(""),
    [drawer, show] = useState(false);
  useEffect(() => {
    function close(e: Event) {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e.type === "pointerdown" && (e.target as Element).closest("header"))
        return;
      set("");
      show(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <>
      <nav
        className={drawer ? "shown" : ""}
        aria-label="Primary"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set("");
        }}
      >
        <StaticLink
          href="/"
          onClick={() => {
            set("");
            show(false);
          }}
        >
          Home
        </StaticLink>
        {menus.map(({ label, key, items }) =>
          items.length ? (
            <div key={key}>
              <button
                aria-expanded={open === key}
                onClick={() => set(open === key ? "" : key)}
              >
                {label}
                <ChevronDown size={14} />
              </button>
              {open === key && (
                <div className="mega">
                  <a href={"/" + key}>
                    {label} overview <CircleChevronRight size={17} />
                  </a>
                  {items.map(([p, n, d]) => (
                    <a href={"/" + p} key={p}>
                      <ArrowUpRight size={17} />
                      {n}
                      <small>{d.split(".")[0]}</small>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <a key={key} href={"/" + key}>
              {label}
            </a>
          ),
        )}
      </nav>
      <div className="actions">
        <button
          className="mode"
          aria-label="Toggle light and dark mode"
          onClick={() => {
            const root = document.documentElement;
            const mode =
              getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
            root.dataset.mode = mode;
            try {
              localStorage.setItem("nova-mode", mode);
            } catch {
              /* Session only */
            }
          }}
        >
          <Sun size={19} />
          <Moon size={19} />
        </button>
        {account && (
          <a className="btn" href={account}>
            Open Demat Account
          </a>
        )}
        <button
          className="mobile"
          aria-label="Navigation"
          aria-expanded={drawer}
          onClick={() => show(!drawer)}
        >
          {drawer ? <X /> : <Menu />}
        </button>
      </div>
    </>
  );
}
