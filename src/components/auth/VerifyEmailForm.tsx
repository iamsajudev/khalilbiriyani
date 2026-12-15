"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiRequest, ApiError } from "@/lib/api";

export default function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const hash = searchParams.get("hash");
  const [status, setStatus] = useState("Use the verification link sent to your email.");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id || !hash) return;
    let cancelled = false;
    void apiRequest<unknown>(
      `auth/email/verify/${encodeURIComponent(id)}/${encodeURIComponent(hash)}`,
    )
      .then((payload) => {
        if (!cancelled) {
          const result = payload as { message?: string };
          setStatus(result.message ?? "Email verified successfully.");
        }
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof ApiError
              ? apiError.message
              : "Email verification failed.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [id, hash]);

  return (
    <div className="signup-form">
      {error ? <p role="alert">{error}</p> : <p role="status">{status}</p>}
      <p className="signin-link">
        Once verified, <Link href="/sign-in">sign in to your account</Link>.
      </p>
    </div>
  );
}
