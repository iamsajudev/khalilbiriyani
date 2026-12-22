"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Offcanvas from "@/components/layout/Offcanvas";
import { useShop } from "@/components/shop/ShopProvider";
import { useAuthStore } from "@/stores/auth-store";
import {
  getSiteInformation,
  type SiteInformationResponse,
} from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/news", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const accountNavItems = [
  { href: "/my-account", label: "Dashboard", icon: "fa-gauge-high" },
  { href: "/my-orders", label: "My Orders", icon: "fa-box" },
  { href: "/my-account/addresses", label: "Addresses", icon: "fa-location-dot" },
  { href: "/my-account/profile", label: "Account Details", icon: "fa-user-pen" },
];

function NavigationLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <ul className="site-header-nav-links">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : Boolean(pathname?.startsWith(item.href));

          return (
            <li key={item.href} className="relative group">
              <Link
                href={item.href}
                className={`text-[14px] font-bold uppercase tracking-wider transition-colors duration-200 py-2 inline-block whitespace-nowrap ${isActive
                  ? "text-[#E64103]"
                  : "text-gray-800 hover:text-[#E64103]"
                  }`}
              >
                {item.label}
              </Link>
              <span
                className={`absolute bottom-0 left-0 w-full h-[2.5px] rounded-full bg-[#E64103] transition-transform duration-200 origin-left ${isActive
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
  const [logoFailed, setLogoFailed] = useState(false);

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
    if (propSettings?.branding) return;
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

  const brandName = settings?.website_name ?? "";
  const siteMotto = settings?.site_motto ?? "";

  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");

  // ✅ BLACK LOGO FIRST for light header, fallback to white
  const logoBlack = settings?.branding?.site_logo_black ?? "";
  const logoWhite = settings?.branding?.site_logo_white ?? "";
  const logoSrc = logoFailed
    ? logoWhite || logoBlack
    : logoBlack || logoWhite;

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
          <div className="site-header-topbar-inner">
            <ul className="site-header-topbar-left">
              {phoneHref && (
                <li className="flex items-center gap-2">
                  <i className="fa-regular fa-phone" aria-hidden="true" />
                  <Link
                    href={`tel:${phoneHref}`}
                    className="hover:text-[#E64103] transition-colors"
                  >
                    {rawPhone || "+17183743225"}
                  </Link>
                </li>
              )}
              {siteMotto && (
                <li className="flex items-center gap-2">
                  <i className="fa-regular fa-utensils" aria-hidden="true" />
                  <Link
                    href={menuUrl}
                    className="hover:text-[#E64103] transition-colors"
                  >
                    {siteMotto || "Authentic Bangladeshi Cuisine"}
                  </Link>
                </li>
              )}
            </ul>

            <div className="site-header-topbar-right">
              <Link
                href="/order-tracking"
                className="hover:text-[#E64103] transition-colors"
              >
                Track Orders
              </Link>
              <Link
                href={orderUrl}
                className="hover:text-[#E64103] transition-colors"
              >
                Order Online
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
          <div className="site-header-container py-3">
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
              <div className="site-header-brand-nav ">
                <Link
                  href="/"
                  aria-label={brandName}
                  className="site-header-logo"
                >
                  {logoSrc ? (
                    <img
                      src="/Khalil-Biryani Jamaica-Logo.png"
                      alt={brandName}
                      className="site-header-logo-image"
                      style={{
                        height: "120px",
                        width: "auto",
                        objectFit: "contain",
                        display: "block",
                      }}
                      onError={() => setLogoFailed(true)}
                    />
                  ) : null}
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
                      className="btn d-inline-flex align-items-center justify-content-center rounded-circle   text-dark text-decoration-none p-0 "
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