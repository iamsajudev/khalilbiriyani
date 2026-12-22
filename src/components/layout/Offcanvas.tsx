"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useShop } from "@/components/shop/ShopProvider";
import MobileNav from "./MobileNav";

type OffcanvasProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Offcanvas({ isOpen, onClose }: OffcanvasProps) {
  const { cartCount, wishlistCount } = useShop();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        id="site-menu-panel"
        className={`offcanvas__info${isOpen ? " info-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="offcanvas__wrapper">
          <div className="offcanvas__content">
            <div className="offcanvas__top d-flex justify-content-between align-items-center">
              <div className="offcanvas__logo">
                <Link href="/">
                  <img src="/logo-main.svg" alt="KhalilBiriyani" />
                </Link>
              </div>
              <div className="offcanvas__close">
                <button type="button" aria-label="Close menu" onClick={onClose}>
                  <i className="fa-thin fa-times" />
                </button>
              </div>
            </div>
            <MobileNav onNavigate={onClose} />
            <div className="shop-icon-right">
              <Link href="/sign-in" className="shop-icon" aria-label="My account">
                <i className="fa-regular fa-user" />
              </Link>
              <Link href="/wishlist" className="shop-icon" aria-label="Wishlist">
                <i className="fa-regular fa-heart" />
                <span>{wishlistCount}</span>
              </Link>
              <Link href="/shop-cart" className="shop-icon" aria-label="Shopping cart">
                <i className="fa-regular fa-bag-shopping" />
                <span>{cartCount}</span>
              </Link>
            </div>
            <form action="#" onSubmit={(event) => event.preventDefault()}>
              <input type="text" placeholder="What are you looking for?" />
              <button type="submit" aria-label="Search">
                <i className="fa-regular fa-magnifying-glass" />
              </button>
            </form>
          </div>
          <div className="social-icon-list">
            <span className="follow-title">Follow us:</span>
            <div className="social-icon d-flex align-items-center">
              <Link href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f" />
              </Link>
              <Link href="#" aria-label="Twitter">
                <i className="fab fa-twitter" />
              </Link>
              <Link href="#" aria-label="Vimeo">
                <i className="fab fa-vimeo-v" />
              </Link>
              <Link href="#" aria-label="Pinterest">
                <i className="fab fa-pinterest-p" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`offcanvas__overlay${isOpen ? " overlay-open" : ""}`}
        role="button"
        aria-label="Close menu"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") onClose();
        }}
      />
    </>
  );
}
