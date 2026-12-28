"use client";
import { useState } from "react";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
export default function Worksheet({ margin }: { margin: boolean }) {
  const fields = margin
    ? ["Required margin from statement ₹", "Eligible funds after haircuts ₹"]
    : [
        "Buy price ₹",
        "Sell price ₹",
        "Shares",
        "Buy brokerage ₹",
        "Sell brokerage ₹",
        "Other costs including taxes ₹",
      ];
  const [values, set] = useState<string[]>(() => fields.map(() => ""));
  const nums = values.map(Number);
  const valid = values.every(
    (v, i) =>
      v !== "" &&
      Number.isFinite(nums[i]) &&
      nums[i] >= 0 &&
      nums[i] <= 1e9 &&
      (margin
        ? i !== 0 || nums[i] > 0
        : i > 2 || (nums[i] > 0 && (i !== 2 || Number.isInteger(nums[i])))),
  );
  const [a, b, c, d, e, f] = nums;
  const gross = (b - a) * c;
  const results: [string, number][] = margin
    ? [[b < a ? "Shortfall" : "Remaining funds", Math.abs(b - a)]]
    : [
        ["Gross trading result", gross],
        ["Total brokerage", d + e],
        ["Total costs", d + e + f],
        ["Net result", gross - d - e - f],
      ];
  return (
    <div className="panel">
      <h2>{margin ? "Check a margin statement" : "Reconcile a share trade"}</h2>
      <p>
        {margin
          ? "Use figures for the same portfolio and timestamp. Enter eligible collateral only once. This checks coverage, not exchange margin requirements."
          : "Use one matched buy and sell for the same number of shares. Enter the actual charges from both sides of your contract note, including any separate depository debit. Enter zero only if no charge applies."}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field, i) => (
          <label key={field}>
            {field}
            <input
              type="number"
              min={i === 0 || (!margin && i < 3) ? 0.01 : 0}
              step={i === 2 ? 1 : "any"}
              value={values[i]}
              onChange={(event) => {
                set(values.map((v, j) => (i === j ? event.target.value : v)));
                document.dispatchEvent(new Event("calculate"));
              }}
            />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {valid ? (
          results.map(([n, x]) => (
            <div key={n}>
              {n}
              <div className="number">{currency.format(x)}</div>
              <div
                className="meter"
                style={{
                  width:
                    (100 * Math.abs(x)) /
                      Math.max(
                        1,
                        ...results.map((r) => Math.abs(r[1])),
                        margin ? a : 0,
                      ) +
                    "%",
                }}
              />
            </div>
          ))
        ) : (
          <p>
            Fill all fields with non-negative values up to 1 billion.{" "}
            {margin
              ? "Required margin must be positive."
              : "Use positive prices and whole shares above zero."}
          </p>
        )}
      </div>
      <button className="outline" onClick={() => set(fields.map(() => ""))}>
        Clear figures
      </button>
      <small>
        Calculated on this device. Not a Nova 6 quotation or confirmation of
        buying power.
      </small>
    </div>
  );
}
