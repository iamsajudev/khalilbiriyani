"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Offcanvas from "@/components/layout/Offcanvas";
import { useShop } from "@/components/shop/ShopProvider";
import { useAuthStore } from "@/stores/auth-store";
import mockData from "@/data/mock-data.json";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/news", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const LOGO_SRC = "/assets/img/logo/mainlogo.svg";

function NavigationLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-7">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : Boolean(pathname?.startsWith(item.href));

          return (
            <li key={item.href} className="relative group">
              <Link
                href={item.href}
                className={`text-[14px] font-bold uppercase tracking-wider transition-colors duration-200 py-2 inline-block whitespace-nowrap ${
                  isActive
                    ? "text-[#E64103]"
                    : "text-gray-800 hover:text-[#E64103]"
                }`}
              >
                {item.label}
              </Link>
              <span
                className={`absolute bottom-0 left-0 w-full h-[2.5px] rounded-full bg-[#E64103] transition-transform duration-200 origin-left ${
                  isActive
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authError, setAuthError] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useShop();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const isHome = pathname === "/";

  useEffect(() => {
    const stickyHeader = document.getElementById("header-sticky");
    if (!stickyHeader) return;
    const updateStickyHeader = () => {
      stickyHeader.classList.toggle("sticky", window.scrollY > 180);
    };

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccountMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [accountMenuOpen]);

  const userInitials =
    user?.name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U";

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <header
        className={`w-full z-[99999] print:hidden transition-all duration-300 ${
          isHome
            ? "absolute inset-x-0 top-0 bg-transparent"
            : "sticky top-0 bg-white shadow-sm"
        }`}
      >
        {/* Top Bar */}
        <div className="hidden lg:block bg-[#FFC222] py-2 border-b border-amber-400/40">
          <div className="container mx-auto px-6 flex items-center justify-between">
            <ul className="flex items-center gap-6 text-[13px] font-semibold text-gray-900 tracking-wide">
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-phone" aria-hidden="true" />
                <a
                  href={`tel:${mockData.company.phone}`}
                  className="hover:text-[#E64103] transition-colors"
                >
                  {mockData.company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-utensils" aria-hidden="true" />
                <a
                  href={mockData.company.menuUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E64103] transition-colors"
                >
                  Authentic Bangladeshi Cuisine
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-6 text-[13px] font-semibold text-gray-900 tracking-wide">
              <Link
                href="/order-tracking"
                className="hover:text-[#E64103] transition-colors"
              >
                Track Orders
              </Link>
              <a
                href={mockData.company.orderUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E64103] transition-colors"
              >
                Order Online
              </a>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div
          id="header-sticky"
          className={`w-full transition-all duration-300 ${
            isHome
              ? "bg-white/95 backdrop-blur-md shadow-sm"
              : "bg-white border-b border-gray-100"
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6">
            {authError && (
              <div
                role="alert"
                className="my-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {authError}
              </div>
            )}

            <div className="flex items-center justify-between h-[80px] md:h-[88px]">
              {/* Left: Logo & Nav */}
              <div className="flex items-center gap-8 xl:gap-12 min-w-0">
                <Link
                  href="/"
                  aria-label={mockData.company.name}
                  className="shrink-0 flex items-center"
                >
                  <img
                    src={LOGO_SRC}
                    alt={mockData.company.name}
                    className="h-[52px] sm:h-[60px] md:h-[110px] w-auto object-contain"
                  />
                </Link>

                <div className="hidden xl:block">
                  <NavigationLinks />
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <div className="flex items-center gap-2">
                  {user ? (
                    <div className="relative" ref={accountMenuRef}>
                      <button
                        type="button"
                        className="flex h-11 items-center gap-1 rounded-full bg-gray-100 py-1 pl-1 pr-3 text-gray-800 transition hover:bg-orange-50"
                        aria-label="Open account menu"
                        aria-haspopup="menu"
                        aria-expanded={accountMenuOpen}
                        aria-controls="customer-account-menu"
                        onClick={() => setAccountMenuOpen((open) => !open)}
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E64103] text-xs font-bold text-white">
                          {userInitials}
                        </span>
                        <i
                          className="fa-solid fa-chevron-down text-xs text-gray-600"
                          aria-hidden="true"
                        />
                      </button>

                      {accountMenuOpen && (
                        <div
                          id="customer-account-menu"
                          role="menu"
                          className="absolute right-0 top-full z-[100000] mt-2.5 w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white py-2 text-sm shadow-xl"
                        >
                          <div className="border-b border-gray-100 px-4 py-3">
                            <p className="font-semibold text-gray-900 truncate">
                              {user.name}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>

                          {[
                            {
                              href: "/my-account",
                              label: "Dashboard",
                              icon: "fa-gauge-high",
                            },
                            {
                              href: "/my-orders",
                              label: "My Orders",
                              icon: "fa-box",
                            },
                            {
                              href: "/my-account/addresses",
                              label: "Addresses",
                              icon: "fa-location-dot",
                            },
                            {
                              href: "/my-account/profile",
                              label: "Account Details",
                              icon: "fa-user-pen",
                            },
                          ].map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              role="menuitem"
                              onClick={() => setAccountMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-gray-700 transition hover:bg-orange-50 hover:text-[#E64103]"
                            >
                              <i
                                className={`fa-solid ${item.icon} w-4 text-center`}
                                aria-hidden="true"
                              />
                              <span>{item.label}</span>
                            </Link>
                          ))}

                          <button
                            type="button"
                            role="menuitem"
                            className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-2.5 text-left text-red-600 transition hover:bg-red-50"
                            onClick={async () => {
                              setAuthError("");
                              try {
                                await signOut();
                                setAccountMenuOpen(false);
                              } catch (error) {
                                setAuthError(
                                  error instanceof Error
                                    ? error.message
                                    : "Sign-out failed.",
                                );
                              }
                            }}
                          >
                            <i
                              className="fa-solid fa-arrow-right-from-bracket w-4 text-center"
                              aria-hidden="true"
                            />
                            <span>Sign out</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href="/sign-in"
                      className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-[#E64103] text-gray-700 hover:text-white transition-all"
                      aria-label="Sign in"
                    >
                      <i className="fa-regular fa-user text-base" aria-hidden="true" />
                    </Link>
                  )}

                  <Link
                    href="/wishlist"
                    className="relative w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-[#E64103] text-gray-700 hover:text-white transition-all"
                    aria-label={`Wishlist (${wishlistCount} items)`}
                  >
                    <i className="fa-regular fa-heart text-base" aria-hidden="true" />
                    <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#E64103] text-white text-[10px] font-bold rounded-full ring-2 ring-white">
                      {wishlistCount}
                    </span>
                  </Link>

                  <Link
                    href="/shop-cart"
                    className="relative w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-[#E64103] text-gray-700 hover:text-white transition-all"
                    aria-label={`Cart (${cartCount} items)`}
                  >
                    <i
                      className="fa-regular fa-bag-shopping text-base"
                      aria-hidden="true"
                    />
                    <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#E64103] text-white text-[10px] font-bold rounded-full ring-2 ring-white">
                      {cartCount}
                    </span>
                  </Link>
                </div>

                {/* CTA Button */}
                <Link
                  href="/contact"
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center justify-center bg-[#E64103] text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wide hover:bg-[#c93802] hover:shadow-lg hover:shadow-[#E64103]/25 transition-all duration-200 whitespace-nowrap"
                >
                  Contact Us
                </Link>

                {/* Mobile Hamburger */}
                <button
                  type="button"
                  className="xl:hidden w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 text-gray-900 hover:bg-gray-200 transition-all"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <i
                    className="fa-solid fa-bars-staggered text-lg"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}