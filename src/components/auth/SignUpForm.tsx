"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useAuthStore } from "@/stores/auth-store";

export default function SignUpForm() {
  const [submitted, setSubmitted] = useState(false);
  const signUp = useAuthStore((state) => state.signUp);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = [
      String(formData.get("firstName") ?? "").trim(),
      String(formData.get("lastName") ?? "").trim(),
    ]
      .filter(Boolean)
      .join(" ");
    signUp(name, String(formData.get("email") ?? ""));
    setSubmitted(true);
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
        <button className="signup-btn" type="submit">
          Sign Up
        </button>
      </form>
      {submitted && (
        <p role="status">
          Demo account created in this browser. Live authentication is not
          configured, and your password was not stored.
        </p>
      )}
    </>
  );
}
