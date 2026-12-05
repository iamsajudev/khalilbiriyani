"use client";

import { useState, type ReactNode } from "react";

export default function LocalTrackingAction({
  className,
  children,
  message,
}: {
  className: string;
  children: ReactNode;
  message: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={() => setSubmitted(true)}
      >
        {children}
      </button>
      {submitted && <span role="status">{message}</span>}
    </>
  );
}
