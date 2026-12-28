"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, type Lead } from "../lib/validation";
import { useState } from "react";
export default function Form({ topic }: { topic: Lead["topic"] }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Lead>({
    resolver: zodResolver(schema),
    defaultValues: { topic, website: "" },
  });
  const [msg, set] = useState("");
  return (
    <form
      className="panel"
      noValidate
      onSubmit={handleSubmit(() => set("Preview validated. Nothing was sent."))}
    >
      {process.env.NODE_ENV === "development" && (
        <p className="previewNotice">
          Local validation only. Use sample details. Nothing is transmitted.
        </p>
      )}
      <input hidden tabIndex={-1} {...register("website")} />
      <div className="grid gap-5 sm:grid-cols-2">
        {(
          [
            "name",
            "mobile",
            "email",
            "city",
            "topic",
            "message",
            "consent",
          ] as const
        ).map((k, i) => (
          <label key={k} className={i > 3 ? "sm:col-span-2" : ""}>
            {k === "consent" && <input type="checkbox" {...register(k)} />}
            {
              [
                "Full name",
                "Mobile number",
                "Email address",
                "City",
                "Enquiry type",
                "Message (no sensitive information)",
                "I consent to Nova 6 using these details to respond to my enquiry.",
              ][i]
            }
            {k === "topic" ? (
              <select {...register(k)}>
                {schema.shape.topic.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : k === "message" ? (
              <textarea {...register(k)} />
            ) : k !== "consent" ? (
              <input
                type={k === "email" ? "email" : k === "mobile" ? "tel" : "text"}
                {...register(k)}
              />
            ) : null}
            <small role="alert">{errors[k]?.message}</small>
          </label>
        ))}
      </div>
      <button className="btn" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Check enquiry"}
      </button>
      <p role="status">{msg}</p>
    </form>
  );
}
