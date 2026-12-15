"use client";

import { useId, useState, type KeyboardEvent } from "react";

export type NiceSelectOption = {
  label: string;
  value: string;
};

type NiceSelectProps = {
  name: string;
  options: NiceSelectOption[];
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export default function NiceSelect({
  name,
  options,
  defaultValue,
  onValueChange,
}: NiceSelectProps) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue ?? options[0]?.value ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((option) => option.value === value) ?? options[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsOpen((open) => !open);
    } else if (event.key === "ArrowDown" && !isOpen) {
      event.preventDefault();
      setIsOpen(true);
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <>
      <div
        className={`nice-select single-select w-100${isOpen ? " open" : ""}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label={name}
        tabIndex={0}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={handleKeyDown}
      >
        <span className="current">{selected?.label}</span>
        <ul className="list" id={listId} role="listbox">
          {options.map((option) => (
            <li
              className={`option${option.value === value ? " selected" : ""}`}
              role="option"
              aria-selected={option.value === value}
              key={option.value}
              onClick={(event) => {
                event.stopPropagation();
                setValue(option.value);
                onValueChange?.(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>
      <select
        name={name}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          onValueChange?.(event.target.value);
        }}
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: "none" }}
      >
        {options.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
}
