"use client";

import {
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

export default function OtpInputs({
  idPrefix,
  label,
  placeholders,
  value,
  onChange,
}: {
  idPrefix: string;
  label: string;
  placeholders: string[];
  value: string[];
  onChange: (digits: string[]) => void;
}) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const updateDigit = (index: number, inputValue: string) => {
    const digit = inputValue.replace(/\D/g, "").slice(-1);
    const nextValue = [...value];
    nextValue[index] = digit;
    onChange(nextValue);
    if (digit && index < value.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < value.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, value.length);
    if (!digits) return;

    event.preventDefault();
    onChange(
      Array.from({ length: value.length }, (_, index) => digits[index] ?? ""),
    );
    inputRefs.current[Math.min(digits.length, value.length - 1)]?.focus();
  };

  return (
    <div className="otp-box">
      {placeholders.map((placeholder, index) => (
        <input
          key={`${idPrefix}-${index}`}
          id={`${idPrefix}-${index + 1}`}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          type="text"
          name={`${idPrefix}-${index + 1}`}
          inputMode="numeric"
          pattern="[0-9]"
          maxLength={1}
          placeholder={placeholder}
          aria-label={`${label} digit ${index + 1}`}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          required
          value={value[index] ?? ""}
          onChange={(event) => updateDigit(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          onPaste={index === 0 ? handlePaste : undefined}
        />
      ))}
    </div>
  );
}
