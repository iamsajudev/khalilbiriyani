"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuthStore } from "@/stores/auth-store";

const navigation = [
  { href: "/my-account", label: "Dashboard", icon: "fa-gauge-high" },
  { href: "/my-orders", label: "My Orders", icon: "fa-box-open" },
  { href: "/my-account/addresses", label: "Addresses", icon: "fa-location-dot" },
  { href: "/my-account/profile", label: "Account Details", icon: "fa-user-pen" },
  { href: "/wishlist", label: "Wishlist", icon: "fa-heart" },
];

function normalizePath(path?: string | null): string {
  if (!path) return "";
  const cleaned = path.split("?")[0]?.split("#")[0] || "";
  if (cleaned.length > 1 && cleaned.endsWith("/")) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
}

function isNavActive(currentPath: string, href: string): boolean {
  const current = normalizePath(currentPath).toLowerCase();
  const target = normalizePath(href).toLowerCase();

  if (!current || !target) return false;
  if (current === target) return true;
  if (target === "/my-account") return false;

  return current.startsWith(`${target}/`);
}

export default function CustomerAccountShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const [signOutError, setSignOutError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSignOutError("");
    setIsSigningOut(true);
    try {
      await signOut();
      router.push("/sign-in");
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : "Could not sign out.",
      );
      setIsSigningOut(false);
    }
  };

  const initials =
    user?.name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "KB";

  return (
    <section className="section-padding customer-account-section">
      <div className="container">
        <div className="row g-4 align-items-start customer-account-layout">
          {/* Sidebar Column */}
          <aside className="col-12 col-lg-3 customer-account-sidebar-column">
            <div className="customer-account-sidebar bg-white rounded-4 border">
              {/* User Header Card */}
              <div className="customer-account-user-card p-4">
                <div className="d-flex align-items-center gap-3">
                  <div className="customer-account-avatar d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0">
                    {initials}
                  </div>
                  <div className="overflow-hidden">
                    <span className="customer-account-badge d-inline-block mb-1">
                      Valued Guest
                    </span>
                    <strong className="d-block text-dark fs-6 text-truncate">
                      {user?.name ?? "My Account"}
                    </strong>
                    <span className="d-block text-muted small text-truncate">
                      {user?.email ?? "Customer Dashboard"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="p-3 pt-2">
                <nav
                  className="customer-account-nav d-flex flex-lg-column gap-2"
                  aria-label="Customer account navigation"
                >
                  {navigation.map((item) => {
                    const active = isNavActive(pathname, item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`customer-account-nav-link d-flex align-items-center justify-content-between px-3 py-2.5 rounded-3 text-decoration-none ${
                          active ? "active is-active" : ""
                        }`}
                      >
                        <span className="d-flex align-items-center gap-3 text-nowrap">
                          <span className="nav-icon-wrap d-inline-flex align-items-center justify-content-center rounded-2">
                            <i
                              className={`fa-solid ${item.icon}`}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="nav-label">{item.label}</span>
                        </span>
                        <i
                          className="fa-solid fa-chevron-right nav-arrow d-none d-lg-inline-block"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>

                {/* Divider & Sign Out */}
                <div className="mt-3 pt-3 border-top">
                  <button
                    type="button"
                    disabled={isSigningOut}
                    className="customer-account-signout d-flex align-items-center gap-3 px-3 py-2.5 rounded-3 fw-semibold w-100 border-0 text-start"
                    onClick={() => void handleSignOut()}
                  >
                    <span className="signout-icon-wrap d-inline-flex align-items-center justify-content-center rounded-2">
                      <i
                        className="fa-solid fa-arrow-right-from-bracket"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
                  </button>
                  {signOutError && (
                    <p
                      className="text-danger small mt-2 mb-0 px-2"
                      role="alert"
                    >
                      {signOutError}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Column */}
          <div className="col-12 col-lg-9 customer-account-main-column">
            <div className="customer-account-content">{children}</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .customer-account-section {
          background: linear-gradient(180deg, #faf8f5 0%, #f5f3ef 100%);
          min-height: 75vh;
        }

        .customer-account-sidebar {
          position: sticky;
          top: 110px;
          border-color: rgba(0, 0, 0, 0.06) !important;
          box-shadow: 0 12px 32px rgba(20, 20, 20, 0.05);
          overflow: hidden;
        }

        .customer-account-user-card {
          background: linear-gradient(135deg, #fff6f0 0%, #fffdf7 100%);
          border-bottom: 1px solid rgba(230, 65, 3, 0.1);
        }

        .customer-account-avatar {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          background: linear-gradient(135deg, #e64103 0%, #ff6b2b 100%);
          font-size: 1.15rem;
          letter-spacing: 0.5px;
          box-shadow: 0 8px 18px rgba(230, 65, 3, 0.28);
        }

        .customer-account-badge {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #b85d00;
          background-color: #ffefc7;
          padding: 2px 8px;
          border-radius: 999px;
        }

        :global(.customer-account-nav-link) {
          padding-top: 0.7rem;
          padding-bottom: 0.7rem;
          color: #4a4f55 !important;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          border: 1px solid transparent;
          background-color: transparent;
        }

        :global(.customer-account-nav-link .nav-icon-wrap) {
          width: 34px;
          height: 34px;
          background-color: #f4f5f7;
          color: #5c636a;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }

        :global(.customer-account-nav-link .nav-arrow) {
          font-size: 0.72rem;
          opacity: 0;
          transform: translateX(-4px);
          transition: all 0.2s ease;
        }

        :global(.customer-account-nav-link:hover:not(.active):not(.is-active)) {
          background-color: #fff8f4 !important;
          color: #e64103 !important;
          transform: translateX(2px);
        }

        :global(
            .customer-account-nav-link:hover:not(.active):not(.is-active)
              .nav-icon-wrap
          ) {
          background-color: #ffe8de;
          color: #e64103;
        }

        :global(
            .customer-account-nav-link:hover:not(.active):not(.is-active)
              .nav-arrow
          ) {
          opacity: 0.6;
          transform: translateX(0);
        }

        :global(.customer-account-nav-link.active),
        :global(.customer-account-nav-link.is-active) {
          background: linear-gradient(135deg, #e64103 0%, #f25416 100%) !important;
          color: #ffffff !important;
          font-weight: 600 !important;
          box-shadow: 0 8px 20px rgba(230, 65, 3, 0.24);
        }

        :global(.customer-account-nav-link.active .nav-label),
        :global(.customer-account-nav-link.is-active .nav-label) {
          color: #ffffff !important;
        }

        :global(.customer-account-nav-link.active .nav-icon-wrap),
        :global(.customer-account-nav-link.is-active .nav-icon-wrap) {
          background-color: rgba(255, 255, 255, 0.22) !important;
          color: #ffffff !important;
        }

        :global(.customer-account-nav-link.active .nav-arrow),
        :global(.customer-account-nav-link.is-active .nav-arrow) {
          opacity: 1 !important;
          transform: translateX(0) !important;
          color: #ffffff !important;
        }

        .customer-account-signout {
          padding-top: 0.7rem;
          padding-bottom: 0.7rem;
          background-color: transparent;
          color: #dc3545;
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }

        .signout-icon-wrap {
          width: 34px;
          height: 34px;
          background-color: #fff0f1;
          color: #dc3545;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }

        .customer-account-signout:hover:not(:disabled) {
          background-color: #fff5f6;
          transform: translateX(2px);
        }

        .customer-account-signout:hover:not(:disabled) .signout-icon-wrap {
          background-color: #dc3545;
          color: #ffffff;
        }

        @media (max-width: 991.98px) {
          .customer-account-sidebar {
            position: static;
          }

          .customer-account-nav {
            overflow-x: auto;
            padding-bottom: 4px;
            scrollbar-width: none;
          }

          .customer-account-nav::-webkit-scrollbar {
            display: none;
          }

          :global(.customer-account-nav-link:hover:not(.active):not(.is-active)) {
            transform: none;
          }
        }

        @media print {
          .customer-account-section {
            background: #ffffff;
          }
          .customer-account-sidebar-column {
            display: none;
          }
          .customer-account-layout {
            margin: 0;
          }
          .customer-account-main-column {
            width: 100%;
            padding: 0;
          }
          .customer-account-content {
            padding: 0;
          }
        }
      `}</style>
    </section>
  );
}