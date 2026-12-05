"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import PasswordField from "./PasswordField";

export default function SignInForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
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
        <button className="signup-btn" type="submit">
          Sign In
        </button>
      </form>
      {submitted && <p role="status">Sign-in is not connected yet.</p>}
    </>
  );
}
