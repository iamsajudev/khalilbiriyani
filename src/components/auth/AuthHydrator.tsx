"use client";

import { useEffect, useState } from "react";
import { ApiError, apiRequest } from "@/lib/api";
import { useAuthStore, userFromPayload } from "@/stores/auth-store";

export default function AuthHydrator() {
  const setUser = useAuthStore((state) => state.setUser);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("auth/me")
      .then((payload) => {
        if (!cancelled) setUser(userFromPayload(payload));
      })
      .catch((apiError: unknown) => {
        if (cancelled) return;
        if (apiError instanceof ApiError && apiError.status === 401) {
          setUser(null);
          return;
        }
        setError(
          apiError instanceof Error
            ? apiError.message
            : "Could not verify the customer session.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, [setUser]);

  return error ? (
    <div className="container py-2" role="alert">
      Account status could not be verified: {error}
    </div>
  ) : null;
}
