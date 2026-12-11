"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { apiRequest, ApiError } from "@/lib/api";

export default function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    try {
      await apiRequest<unknown>("auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setSubmitted(true);
    } catch (apiError) {
      setError(apiError instanceof ApiError ? apiError.message : "Request failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="forgot-password-email">Enter Your Email ID</label>
          <input
            id="forgot-password-email"
            name="email"
            type="email"
            placeholder="Your email ID here"
            autoComplete="email"
            required
          />
        </div>
        <div className="signin-link">
          Don’t have an account? <Link href="/sign-up">Sign Up</Link>
        </div>
        <button className="signup-btn" type="submit" disabled={submitting}>
          {submitting ? "Sending..." : "Send Request"}
        </button>
      </form>
      {submitted && <p role="status">Password reset instructions have been sent.</p>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
