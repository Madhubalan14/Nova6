"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const id = "G-1MVE9ZEJ0C";
const site = "https://nova6.in";
const key = "nova6.analytics.v1";
const disabled = "ga-disable-G-1MVE9ZEJ0C";
type Choice = "ask" | "yes" | "no";
type Browser = Window & { dataLayer?: unknown[]; [disabled]?: boolean };
let started = false;
let lastPage = "";
const used = new Set<string>();
const leads = new Set<string>();

function tag(...args: unknown[]) {
  const browser = window as Browser;
  // The Google tag consumes Arguments objects, not arrays.
  function enqueue() {
    (browser.dataLayer ??= []).push(arguments);
  }
  Reflect.apply(enqueue, null, args);
}

function event(name: string, params: Record<string, string> = {}) {
  if (started && !(window as Browser)[disabled])
    tag("event", name, { send_to: id, ...params });
}

function preference(): Choice {
  try {
    const value = localStorage.getItem(key);
    if (value === "yes" || value === "no") return value;
  } catch {
    /* Keep the decision in memory when storage is blocked. */
  }
  return "ask";
}

function revoke() {
  (window as Browser)[disabled] = true;
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name === "_ga" || name === "_ga_1MVE9ZEJ0C") {
      for (const domain of ["", ";Domain=nova6.in"])
        document.cookie = name + "=;Max-Age=0;Path=/" + domain;
    }
  }
  location.reload();
}

export default function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice | null>(null);
  useEffect(() => {
    if (
      location.origin !== site ||
      window.top !== window ||
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl
    )
      return;
    function sync() {
      const saved = preference();
      if (started && saved !== "yes") revoke();
      else setChoice(saved);
    }
    function storage(e: StorageEvent) {
      if (!e.key || e.key === key) sync();
    }
    sync();
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    if (choice !== "yes" || location.origin !== site) return;
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical || canonical.href !== site + path) return;
    if (!started) {
      started = true;
      const denied = {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      };
      tag("consent", "default", { ...denied, analytics_storage: "denied" });
      tag("consent", "update", { ...denied, analytics_storage: "granted" });
      tag("js", new Date());
      tag("config", id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        allow_enhanced_conversions: false,
        page_location: site + path,
        page_referrer: "",
        page_title: document.title,
      });
    }
    if (lastPage !== path) {
      used.clear();
      tag("set", {
        page_location: site + path,
        page_referrer: lastPage ? site + lastPage : "",
        page_title: document.title,
      });
      event("page_view", { page_location: site + path });
      lastPage = path;
    }
    if (!document.getElementById("nova6-ga")) {
      const script = document.createElement("script");
      script.id = "nova6-ga";
      script.referrerPolicy = "no-referrer";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.append(script);
    }
    function click(e: MouseEvent) {
      const a =
        e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(a instanceof HTMLAnchorElement) || e.defaultPrevented) return;
      if (a.protocol === "mailto:") {
        event("enquiry_click");
        return;
      }
      if (!["http:", "https:"].includes(a.protocol)) return;
      if (a.origin !== site)
        event("outbound_click", { link_domain: a.hostname });
      else if (a.pathname !== path)
        event("navigation", {
          placement: a.closest("header")
            ? "header"
            : a.closest("footer")
              ? "footer"
              : "content",
        });
    }
    function calculate(e: Event) {
      if (!(e.target instanceof Element)) return;
      const panel = e.target.closest<HTMLElement>("[data-calculator]");
      const kind = panel?.dataset.calculator;
      if (!kind || !panel || used.has(kind)) return;
      requestAnimationFrame(() => {
        if (
          !panel.isConnected ||
          used.has(kind) ||
          !panel.querySelector(".number,progress")
        )
          return;
        used.add(kind);
        event("calculator_use", { calculator_type: kind });
      });
    }
    function confirmed(e: Event) {
      const receipt = (e as CustomEvent).detail?.receiptId;
      if (typeof receipt !== "string" || !receipt || leads.has(receipt)) return;
      leads.add(receipt);
      event("generate_lead");
    }
    document.addEventListener("click", click);
    document.addEventListener("input", calculate);
    document.addEventListener("nova6:enquiry-confirmed", confirmed);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("input", calculate);
      document.removeEventListener("nova6:enquiry-confirmed", confirmed);
    };
  }, [choice, path]);

  function choose(value: Choice) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Session only. */
    }
    if (started && value !== "yes") revoke();
    else setChoice(value);
  }
  if (!choice) return null;
  return (
    <>
      <small className="mt-3">
        {choice === "ask" ? (
          <>
            Allow Google Analytics cookies to measure visits, navigation,
            calculator use and enquiries? Google processes device and cookie
            identifiers. Optional; withdraw here anytime.{" "}
            <button className="underline p-2" onClick={() => choose("yes")}>
              Allow analytics
            </button>
            <button className="underline p-2" onClick={() => choose("no")}>
              Decline analytics
            </button>
          </>
        ) : choice === "yes" ? (
          <button className="underline" onClick={() => choose("no")}>
            Withdraw analytics consent
          </button>
        ) : (
          <button className="underline" onClick={() => choose("ask")}>
            Analytics preferences
          </button>
        )}
      </small>
    </>
  );
}
