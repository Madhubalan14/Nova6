"use client";
import { useState } from "react";
import { compute } from "../lib/math";
const modes: Record<string, [string[], number[], string]> = {
  "compound-interest": [
    ["Principal ₹", "Annual rate %", "Years", "Periods per year"],
    [100000, 8, 5, 4],
    "Each period earns the annual rate divided by the number of periods. Final value = principal × (1 + periodic rate) raised to the total periods.",
  ],
  sip: [
    ["Monthly investment ₹", "Annual rate %", "Years"],
    [5000, 10, 10],
    "Payments at the start of each month, nominal annual rate divided by 12.",
  ],
  lumpsum: [
    ["Initial investment ₹", "Annual rate %", "Years"],
    [100000, 10, 10],
    "Annual compounding with no withdrawals.",
  ],
  cagr: [
    ["Starting value ₹", "Ending value ₹", "Years"],
    [100000, 160000, 5],
    "Annualised change with no deposits or withdrawals.",
  ],
  "stock-average": [
    ["First price ₹", "First quantity", "Second price ₹", "Second quantity"],
    [100, 10, 125, 20],
    "Total purchase cost divided by total shares.",
  ],
};
const money = (v: number) =>
  v.toLocaleString("en-IN", { style: "currency", currency: "INR" });
export default function Calculator({
  initial = "sip",
  choices,
}: {
  initial?: string;
  choices: string[];
}) {
  const [kind, set] = useState(initial),
    [v, change] = useState(modes[initial][1].map(String));
  const [fields, , note] = modes[kind],
    nums = v.map(Number),
    [a, b, c] = nums;
  const valid =
    (kind !== "compound-interest" || [1, 2, 4, 12, 365].includes(nums[3])) &&
    v.every(
      (s, i) =>
        s !== "" &&
        Number.isFinite(nums[i]) &&
        (fields[i].includes("%")
          ? nums[i] >= 0 && nums[i] <= 100
          : nums[i] > 0 && nums[i] <= 1e10) &&
        (!/Years|quantity/.test(fields[i]) || Number.isInteger(nums[i])) &&
        (fields[i] !== "Years" || nums[i] <= 60),
    );
  const value = compute(kind, nums),
    base = kind === "sip" ? a * 12 * c : a,
    final = kind === "cagr" ? b : value;
  return (
    <div className="panel">
      <div className="tabs">
        {choices
          .filter((k) => modes[k])
          .map((k) => (
            <button
              key={k}
              aria-pressed={k === kind}
              onClick={() => {
                set(k);
                change(modes[k][1].map(String));
              }}
            >
              {k.replace("-", " ").toUpperCase()}
            </button>
          ))}
      </div>
      <div className="split">
        <div>
          {fields.map((f, i) => (
            <div key={f}>
              <label>
                {f}
                {f === "Periods per year" ? (
                  <select
                    value={v[i]}
                    onChange={(e) =>
                      change(v.map((x, j) => (i === j ? e.target.value : x)))
                    }
                  >
                    {[1, 2, 4, 12, 365].map((n, j) => (
                      <option key={n} value={n}>
                        {
                          [
                            "Annual",
                            "Half-yearly",
                            "Quarterly",
                            "Monthly",
                            "Daily",
                          ][j]
                        }
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    step="any"
                    value={v[i]}
                    onChange={(e) => {
                      change(v.map((s, j) => (j === i ? e.target.value : s)));
                      document.dispatchEvent(new Event("calculate"));
                    }}
                  />
                )}
              </label>
              {f !== "Periods per year" && (
                <input
                  type="range"
                  aria-label={
                    "Adjust " + f.replace("Annual rate %", "return assumption")
                  }
                  min={f.includes("%") ? 0 : 1}
                  max={
                    f === "Years"
                      ? 60
                      : f.includes("%")
                        ? 100
                        : Math.min(1e10, Math.max(1000000, nums[i]))
                  }
                  step={f.includes("%") ? 0.1 : 1}
                  value={nums[i]}
                  onChange={(e) =>
                    change(v.map((x, j) => (i === j ? e.target.value : x)))
                  }
                />
              )}
            </div>
          ))}
        </div>
        <div aria-live="polite">
          {valid ? (
            <>
              <small>
                {kind === "cagr"
                  ? "Annualised growth"
                  : kind === "stock-average"
                    ? "Average price"
                    : "Estimated value"}
              </small>
              <h3 className="number">
                {kind === "cagr" ? value.toFixed(2) + "%" : money(value)}
              </h3>
              {kind !== "stock-average" && (
                <p>Change in value: {money(final - base)}</p>
              )}
              {[
                [
                  kind === "sip"
                    ? "Contributed"
                    : kind === "stock-average"
                      ? "First price"
                      : "Starting amount",
                  base,
                ],
                [
                  kind === "stock-average" ? "Average price" : "End value",
                  final,
                ],
              ].map(([n, x]) => (
                <div key={n}>
                  {n}: {money(+x)}
                  <div
                    className="meter"
                    style={{ width: (100 * +x) / Math.max(base, final) + "%" }}
                  />
                </div>
              ))}
            </>
          ) : (
            "Enter positive amounts, whole quantities, 1–60 whole years and a rate from 0 to 100%."
          )}
        </div>
      </div>
      <p>
        {note} Illustrative only. Excludes fees, taxes and inflation. Returns
        are not guaranteed.
      </p>
    </div>
  );
}
