"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Offcanvas from "@/components/layout/Offcanvas";
import { isNavigationItemActive, navItems } from "@/components/layout/nav-items";
import { useShop } from "@/components/shop/ShopProvider";
import { useAuthStore } from "@/stores/auth-store";
import {
  getSiteInformation,
  type SiteInformationResponse,
} from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

const LOGO_SRC = "/Khalil-Biryani Jamaica-Logo.png";

const accountNavItems = [
  { href: "/my-account", label: "Dashboard", icon: "fa-gauge-high" },
  { href: "/my-orders", label: "My Orders", icon: "fa-box" },
  { href: "/my-account/addresses", label: "Addresses", icon: "fa-location-dot" },
  { href: "/my-account/profile", label: "Account Details", icon: "fa-user-pen" },
];

function NavigationLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openDropdown) return;
    const handleOutsideClick = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="site-header-nav">
      <ul className="site-header-nav-links">
        {navItems.map((item) => {
          const isActive = isNavigationItemActive(item.href, pathname, searchParams);
          const hasChildren = Boolean(item.children?.length);
          const isOpen = openDropdown === item.href;
          const submenuId = `site-header-submenu-${item.label
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`;

          return (
            <li key={item.href} className="site-header-nav-item">
              <div className="site-header-nav-item-row">
                <Link
                  href={item.href}
                  className={`site-header-nav-link${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>

                {hasChildren && (
                  <button
                    type="button"
                    className="site-header-dropdown-toggle"
                    aria-label={`${isOpen ? "Close" : "Open"} ${item.label} menu`}
                    aria-expanded={isOpen}
                    aria-controls={submenuId}
                    onClick={() => {
                      setOpenDropdown((current) =>
                        current === item.href ? null : item.href,
                      );
                    }}
                  >
                    <i
                      className="fa-solid fa-chevron-down"
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>

              {hasChildren && item.children && (
                <ul
                  id={submenuId}
                  className="site-header-dropdown"
                  hidden={!isOpen}
                >
                  {item.children.map((child) => {
                    const childIsActive = isNavigationItemActive(
                      child.href,
                      pathname,
                      searchParams,
                    );

                    return (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={
                            childIsActive
                              ? "site-header-dropdown-link active"
                              : "site-header-dropdown-link"
                          }
                          aria-current={childIsActive ? "page" : undefined}
                          onClick={() => setOpenDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function SiteHeader({
  siteSettings,
}: {
  siteSettings?: SiteSettings | SiteInformationResponse | null;
}) {
  const [fetchedSettings, setFetchedSettings] = useState<SiteSettings | null>(
    null
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [authError, setAuthError] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const accountMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useShop();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const isHome = pathname === "/";

  const propSettings: SiteSettings | null =
    siteSettings && "settings" in siteSettings
      ? (siteSettings as SiteInformationResponse).settings
      : (siteSettings as SiteSettings | null | undefined) ?? null;

  useEffect(() => {
    if (propSettings) return;
    let active = true;
    getSiteInformation().then((res) => {
      if (active && res?.settings) {
        setFetchedSettings(res.settings);
      }
    });
    return () => {
      active = false;
    };
  }, [propSettings]);

  const settings = propSettings ?? fetchedSettings;

  const brandName = settings?.website_name ?? "Khalil Biryani Jamaica";
  const siteMotto = settings?.site_motto ?? "";

  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");

  const siteUrl = settings?.seo?.site_url?.replace(/\/+$/, "") ?? "";
  const menuUrl = siteUrl ? `${siteUrl}/menu` : "/menu";
  const orderUrl = siteUrl ? `${siteUrl}/shop` : "/shop";

  useEffect(() => {
    const stickyHeader = document.getElementById("header-sticky");
    if (!stickyHeader) return;
    const updateStickyHeader = () => {
      stickyHeader.classList.toggle("site-header-sticky", window.scrollY > 180);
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

  const firstName = user?.name?.trim().split(/\s+/)[0] || "Account";

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <header
        className={`site-header-root ${isHome ? "site-header-home" : "site-header-inner-page"
          }`}
      >
        {/* TOP BAR */}
        <div className="site-header-topbar">
          <div className="site-header-topbar-inner container">
            <ul className="site-header-topbar-left">
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-phone" aria-hidden="true" />
                <Link
                  href={`tel:${phoneHref || "+17183743225"}`}
                  className="hover:text-[#E64103] transition-colors"
                >
                  {rawPhone || "+17183743225"}
                </Link>
              </li>
              <span>|</span>
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-utensils" aria-hidden="true" />
                <Link
                  href={menuUrl}
                  className="hover:text-[#E64103] transition-colors"
                >
                  {siteMotto || "Authentic Bangladeshi Cuisine"}
                </Link>
              </li>
            </ul>

            <div className="site-header-topbar-right">
              <Link
                href="/order-tracking"
                className=" transition-colors"
              >
                Track Orders
              </Link>
              <span>|</span>
              <Link
                href={orderUrl}
                className=" transition-colors"
              >
                Order Online
              </Link>
              <span>|</span>
              <Link
                href="/catering-menu"
                className=" transition-colors"
              >
                Catering Menu
              </Link>
            </div>
          </div>
        </div>

        {/* MAIN HEADER */}
        <div
          id="header-sticky"
          className={`site-header-main ${isHome ? "site-header-main-home" : "site-header-main-inner"
            }`}
        >
          <div className="site-header-container py-3 container">
            {authError && (
              <div
                role="alert"
                className="my-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {authError}
              </div>
            )}

            <div className="site-header-row">
              {/* LOGO */}
              <div className="site-header-brand-nav">
                <Link
                  href="/"
                  aria-label={brandName}
                  className="site-header-logo"
                >
                  <img
                    src={LOGO_SRC}
                    alt={brandName}
                    className="site-header-logo-image"
                  />
                </Link>
              </div>

              {/* NAVIGATION */}
              <div className="site-header-desktop-nav">
                <NavigationLinks />
              </div>

              {/* RIGHT ACTIONS */}
              <div className="site-header-right-actions">
                <div className="site-header-action-icons">
                  {user ? (
                    <div
                      ref={accountMenuRef}
                      style={{ position: "relative", display: "inline-flex" }}
                    >
                      <button
                        type="button"
                        aria-label="Open account menu"
                        aria-haspopup="menu"
                        aria-expanded={accountMenuOpen}
                        aria-controls="customer-account-menu"
                        onClick={() => setAccountMenuOpen((open) => !open)}
                      >
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#1f2937",
                            maxWidth: "150px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {firstName.slice(0, 1)}
                        </div>
                      </button>

                      {accountMenuOpen && (
                        <div
                          id="customer-account-menu"
                          role="menu"
                          style={{
                            position: "absolute",
                            right: 0,
                            left: "auto",
                            top: "calc(100% + 12px)",
                            width: "268px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #eceae4",
                            borderRadius: "16px",
                            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.16)",
                            padding: "10px",
                            zIndex: 100000,
                            textAlign: "left",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              padding: "6px 8px 12px",
                              marginBottom: "6px",
                              borderBottom: "1px solid #f3f4f6",
                            }}
                          >
                            <div
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "40px",
                                height: "40px",
                                borderRadius: "12px",
                                backgroundColor: "#fff7ed",
                                color: "#E64103",
                                border: "1px solid #fed7aa",
                                fontSize: "13px",
                                fontWeight: 800,
                                flexShrink: 0,
                              }}
                            >
                              {userInitials}
                            </div>

                            <div style={{ minWidth: 0, flex: 1 }}>
                              <div
                                style={{
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  color: "#111827",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  lineHeight: 1.3,
                                }}
                              >
                                {user.name}
                              </div>
                              <div
                                style={{
                                  fontSize: "12px",
                                  color: "#6b7280",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  marginTop: "2px",
                                  lineHeight: 1.3,
                                }}
                              >
                                {user.email}
                              </div>
                            </div>
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "2px",
                            }}
                          >
                            {accountNavItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                onClick={() => setAccountMenuOpen(false)}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "12px",
                                  padding: "10px 12px",
                                  borderRadius: "10px",
                                  fontSize: "14px",
                                  fontWeight: 500,
                                  color: "#1f2937",
                                  textDecoration: "none",
                                  lineHeight: 1.4,
                                  backgroundColor: "#ffffff",
                                }}
                              >
                                <i
                                  className={`fa-solid ${item.icon}`}
                                  aria-hidden="true"
                                  style={{
                                    width: "18px",
                                    textAlign: "center",
                                    fontSize: "14px",
                                    flexShrink: 0,
                                  }}
                                />
                                <div>{item.label}</div>
                              </Link>
                            ))}
                          </div>

                          <div
                            style={{
                              height: "1px",
                              backgroundColor: "#f3f4f6",
                              margin: "8px 4px",
                            }}
                          />

                          <button
                            type="button"
                            role="menuitem"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              width: "100%",
                              padding: "10px 12px",
                              borderRadius: "10px",
                              fontSize: "14px",
                              fontWeight: 600,
                              color: "#dc2626",
                              backgroundColor: "#ffffff",
                              border: "none",
                              textAlign: "left",
                              cursor: "pointer",
                            }}
                            onClick={async () => {
                              setAuthError("");
                              try {
                                await signOut();
                                setAccountMenuOpen(false);
                              } catch (error) {
                                setAuthError(
                                  error instanceof Error
                                    ? error.message
                                    : "Sign-out failed."
                                );
                              }
                            }}
                          >
                            <i
                              className="fa-solid fa-arrow-right-from-bracket"
                              aria-hidden="true"
                              style={{
                                width: "18px",
                                textAlign: "center",
                                fontSize: "14px",
                                flexShrink: 0,
                              }}
                            />
                            <div>Sign out</div>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href="/sign-in"
                      className="btn d-inline-flex align-items-center justify-content-center rounded-circle text-dark text-decoration-none p-0"
                      style={{ width: "44px", height: "44px" }}
                      aria-label="Sign in"
                    >
                      <i
                        className="fa-regular fa-user"
                        aria-hidden="true"
                        style={{ fontSize: "18px" }}
                      />
                    </Link>
                  )}

                  <Link
                    href="/wishlist"
                    className="relative w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-[#E64103] text-gray-700 hover:text-white transition-all"
                    aria-label={`Wishlist (${wishlistCount} items)`}
                  >
                    <i
                      className="fa-regular fa-heart text-base"
                      aria-hidden="true"
                    />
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

                <Link href="/contact" className="site-header-cta">
                  Contact Us
                </Link>

                <button
                  type="button"
                  className="site-header-menu-button"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  aria-controls="site-menu-panel"
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <i
                    className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars-staggered"} text-lg`}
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