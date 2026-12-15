"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { ApiError } from "@/lib/api";

export default function SignUpForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const signUp = useAuthStore((state) => state.signUp);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const name = [
      String(formData.get("firstName") ?? "").trim(),
      String(formData.get("lastName") ?? "").trim(),
    ]
      .filter(Boolean)
      .join(" ");
    try {
      await signUp(
        name,
        String(formData.get("email") ?? ""),
        String(formData.get("password") ?? ""),
      );
      setSubmitted(true);
    } catch (apiError) {
      setError(apiError instanceof ApiError ? apiError.message : "Sign-up failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="sign-up-first-name">First Name</label>
              <input
                id="sign-up-first-name"
                name="firstName"
                type="text"
                placeholder="Jone"
                autoComplete="given-name"
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="sign-up-last-name">Last Name</label>
              <input
                id="sign-up-last-name"
                name="lastName"
                type="text"
                placeholder="Fisher"
                autoComplete="family-name"
                required
              />
            </div>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="sign-up-email">Enter Your Email ID</label>
          <input
            id="sign-up-email"
            name="email"
            type="email"
            placeholder="Your email ID here"
            autoComplete="email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="sign-up-password">Password</label>
          <input
            id="sign-up-password"
            name="password"
            type="password"
            placeholder="Enter password"
            autoComplete="new-password"
            required
          />
        </div>
        <div className="signin-link">
          Have an accounts? <Link href="/sign-in">Sign In</Link>
        </div>
        <button className="signup-btn" type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Sign Up"}
        </button>
      </form>
      {submitted && (
        <p role="status">
          Account created. Verify your email, then sign in to continue.
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
