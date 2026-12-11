"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import PasswordField from "./PasswordField";
import { useAuthStore } from "@/stores/auth-store";
import { ApiError } from "@/lib/api";

export default function SignInForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const signIn = useAuthStore((state) => state.signIn);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      await signIn(
        String(formData.get("email") ?? ""),
        String(formData.get("password") ?? ""),
      );
      setSubmitted(true);
    } catch (apiError) {
      setError(apiError instanceof ApiError ? apiError.message : "Sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="sign-in-email">Enter Your Email ID</label>
          <input
            id="sign-in-email"
            name="email"
            type="email"
            placeholder="Your email ID here"
            autoComplete="email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="sign-in-password">Enter Your Password</label>
          <PasswordField
            id="sign-in-password"
            name="password"
            placeholder="Enter Your Password..."
            autoComplete="current-password"
          />
        </div>
        <p className="forgot-password">
          <Link href="/forget-password">Forget password</Link>
        </p>
        <div className="signin-link">
          Don’t have an account? <Link href="/sign-up">Sign Up</Link>
        </div>
        <button className="signup-btn" type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign In"}
        </button>
      </form>
      {submitted && <p role="status">Signed in successfully.</p>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
