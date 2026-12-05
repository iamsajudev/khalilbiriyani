"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import OtpInputs from "./OtpInputs";

export default function VerifyEmailForm() {
  const [otp, setOtp] = useState(Array<string>(6).fill(""));
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="verify-email-address">Email Address</label>
          <input
            id="verify-email-address"
            name="email"
            type="email"
            placeholder="example@gmail.com"
            autoComplete="email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="verify-otp-1">Enter OTP</label>
          <OtpInputs
            idPrefix="verify-otp"
            label="Verification code"
            placeholders={Array<string>(6).fill("-")}
            value={otp}
            onChange={setOtp}
          />
        </div>
        <button className="signup-btn" type="submit">
          Verify Email
        </button>
        <div className="signin-link">
          Don’t have a code?{" "}
          <Link href="/new-password">Resend Code</Link>
        </div>
      </form>
      {submitted && <p role="status">Email verification is not connected yet.</p>}
    </>
  );
}
