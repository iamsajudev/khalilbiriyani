"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import OtpInputs from "./OtpInputs";
import PasswordField from "./PasswordField";

export default function NewPasswordForm() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get("password") !== formData.get("confirmPassword")) {
      setStatus("Passwords do not match.");
      return;
    }
    setStatus("Password update is not connected yet.");
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-password-otp-1">Enter OTP</label>
          <OtpInputs
            idPrefix="new-password-otp"
            label="Verification code"
            placeholders={["5", "7", "9", "2", "3", "8"]}
            value={otp}
            onChange={setOtp}
          />
        </div>
        <div className="form-group">
          <label htmlFor="new-password-value">New Password</label>
          <PasswordField
            id="new-password-value"
            name="password"
            placeholder="**************"
            autoComplete="new-password"
          />
        </div>
        <div className="form-group">
          <label htmlFor="new-password-confirm">Confirm Password</label>
          <PasswordField
            id="new-password-confirm"
            name="confirmPassword"
            placeholder="**************"
            autoComplete="new-password"
          />
        </div>
        <button className="signup-btn" type="submit">
          Update Password
        </button>
        <div className="signin-link">
          Don’t have a code? Resend Code <Link href="/new-password-2">Resend Code</Link>
        </div>
      </form>
      {status && <p role="status">{status}</p>}
    </>
  );
}
