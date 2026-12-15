"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import PasswordField from "./PasswordField";
import { apiRequest, ApiError } from "@/lib/api";

export default function NewPasswordForm() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get("password") !== formData.get("confirmPassword")) {
      setStatus("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      await apiRequest<unknown>("auth/reset-password", {
        method: "POST",
        body: JSON.stringify({
          email: String(formData.get("email") ?? ""),
          token,
          password: String(formData.get("password") ?? ""),
          password_confirmation: String(formData.get("confirmPassword") ?? ""),
        }),
      });
      setStatus("Password updated successfully.");
    } catch (apiError) {
      setStatus(apiError instanceof ApiError ? apiError.message : "Password update failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-password-email">Email</label>
          <input id="new-password-email" name="email" type="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="new-password-token">Password reset token</label>
          <input
            id="new-password-token"
            name="token"
            type="text"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            autoComplete="one-time-code"
            required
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
        <button className="signup-btn" type="submit" disabled={submitting}>
          {submitting ? "Updating..." : "Update Password"}
        </button>
        <div className="signin-link">
          Don’t have a code? Resend Code <Link href="/new-password-2">Resend Code</Link>
        </div>
      </form>
      {status && <p role="status">{status}</p>}
    </>
  );
}
