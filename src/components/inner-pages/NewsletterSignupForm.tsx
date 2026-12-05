"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterSignupForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter your email" required />
        <button className="email-btn" type="submit">
          Subscribe
        </button>
      </form>
      {submitted && (
        <p role="status">Newsletter signup is not connected yet.</p>
      )}
    </>
  );
}
