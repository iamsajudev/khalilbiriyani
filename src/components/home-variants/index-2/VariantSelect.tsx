"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type VariantSelectProps = {
  className: string;
  options: string[];
};

export default function VariantSelect({ className, options }: VariantSelectProps) {
  const [selected, setSelected] = useState(options[0]);
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!selectRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, [open]);

  const selectOption = (index: number) => {
    setSelected(options[index]);
    setFocusedIndex(index);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setFocusedIndex((index) => (index + direction + options.length) % options.length);
      setOpen(true);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) selectOption(focusedIndex);
      else setOpen(true);
    }
  };

  return (
    <div
      className={`nice-select ${className}${open ? " open" : ""}`}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={open}
      tabIndex={0}
      ref={selectRef}
      onClick={() => setOpen((isOpen) => !isOpen)}
      onKeyDown={onKeyDown}
    >
      <span className="current">{selected}</span>
      <ul className="list" role="listbox">
        {options.map((option, index) => (
          <li
            key={option}
            className={`option${selected === option ? " selected" : ""}${focusedIndex === index && open ? " focus" : ""}`}
            role="option"
            aria-selected={selected === option}
            onClick={(event) => {
              event.stopPropagation();
              selectOption(index);
            }}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
}
