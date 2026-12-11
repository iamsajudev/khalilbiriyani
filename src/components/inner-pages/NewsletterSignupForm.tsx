"use client";

import { useState, type FormEvent } from "react";
import { apiRequest, ApiError } from "@/lib/api";

export default function NewsletterSignupForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    try {
      await apiRequest<unknown>("newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setSubmitted(true);
      form.reset();
    } catch (apiError) {
      setError(apiError instanceof ApiError ? apiError.message : "Subscription failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Enter your email" required />
        <button className="email-btn" type="submit" disabled={submitting}>
          {submitting ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      {submitted && <p role="status">Subscribed successfully.</p>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
