"use client";

import { useEffect } from "react";

type SearchPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SearchPopup({ isOpen, onClose }: SearchPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("locked");
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("locked");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`search-popup${isOpen ? " active" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <button
        className="search-popup__overlay search-toggler"
        type="button"
        aria-label="Close search"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />
      <div className="search-popup__content">
        <form action="#" className="search-popup__form">
          <input type="text" placeholder="Search Here..." aria-label="Search" />
          <button className="search-btn" type="submit" aria-label="Submit search">
            <i className="fa-regular fa-magnifying-glass" />
          </button>
        </form>
      </div>
    </div>
  );
}
