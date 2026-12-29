"use client";
import { useState } from "react";
import { Target } from "lucide-react";
export default function Goal() {
  const [target, setTarget] = useState("300000"),
    [saved, setSaved] = useState("60000"),
    [months, setMonths] = useState("24");
  const valid =
    [target, saved, months].every(
      (v) => v !== "" && Number.isSafeInteger(+v) && +v >= 0,
    ) &&
    +target > 0 &&
    +months > 0;
  const gap = Math.max(0, +target - +saved);
  return (
    <div className="goal" data-calculator="goal">
      <h3>
        <Target /> Goal worksheet
      </h3>
      <div className="goalInputs">
        <label>
          Target ₹
          <input
            type="number"
            min="1"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </label>
        <label>
          Saved ₹
          <input
            type="number"
            min="0"
            value={saved}
            onChange={(e) => setSaved(e.target.value)}
          />
        </label>
        <label>
          Months
          <input
            type="number"
            min="1"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
          />
        </label>
      </div>
      <output aria-live="polite">
        {valid
          ? gap
            ? "₹" +
              Math.ceil(gap / +months).toLocaleString("en-IN") +
              " per month"
            : "Goal reached"
          : "Use whole numbers, a positive target and at least one month. Savings cannot be negative."}
      </output>
      {valid && (
        <progress
          aria-label="Goal funded"
          max={+target}
          value={Math.min(+target, +saved)}
        />
      )}
      <small>
        Remaining amount divided by months, rounded up. No investment growth or
        inflation assumed.
      </small>
    </div>
  );
}
