"use client";

import { useState } from "react";

export default function PasswordField({
  id,
  name,
  placeholder,
  autoComplete,
}: {
  id: string;
  name: string;
  placeholder: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        className="toggle-password"
        aria-label={visible ? "Hide Password" : "Show Password"}
        aria-pressed={visible}
        onClick={() => setVisible((value) => !value)}
      >
        <i
          className={`fa-regular ${visible ? "fa-eye" : "fa-eye-slash"}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
