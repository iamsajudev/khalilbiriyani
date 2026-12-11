"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

// আপনার আসল লোগোর পাথ এখানে দিন
const LOGO_SRC = "/assets/img/logo/mainlogo.svg";

function NavigationLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-8">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

          return (
            <li key={item.href} className="relative group">
              <Link
                href={item.href}
                className={`text-[15px] font-bold uppercase tracking-wide transition-colors duration-300 py-2 inline-block ${isActive
                    ? "text-[#E64103]"
                    : "text-gray-800 hover:text-[#E64103]"
                  }`}
              >
                {item.label}
              </Link>
              {/* হোভার এবং অ্যাক্টিভ স্টেটের জন্য আন্ডারলাইন অ্যানিমেশন */}
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#E64103] transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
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
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useShop();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const isHome = pathname === "/";

  useEffect(() => {
    const stickyHeader = document.getElementById("header-sticky");
    if (!stickyHeader) return;
    const updateStickyHeader = () => {
      stickyHeader.classList.toggle("sticky", window.scrollY > 250);
    };

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <header
        className={`w-full z-[99999] transition-all duration-300 ${isHome ? "absolute inset-x-0 top-0 bg-transparent" : "sticky top-0 bg-white shadow-sm"
          }`}
      >
        {/* Top Bar */}
        <div className="hidden lg:block bg-[#FFC222] py-2">
          <div className="container mx-auto px-6 flex items-center justify-between">
            <ul className="flex items-center gap-6 text-[13px] font-semibold text-gray-900 tracking-wide">
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-phone" />
                <a href={`tel:${mockData.company.phone}`} className="hover:text-[#E64103] transition-colors">
                  {mockData.company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-regular fa-utensils" />
                <a href={mockData.company.menuUrl} target="_blank" rel="noreferrer" className="hover:text-[#E64103] transition-colors">
                  Authentic Bangladeshi Cuisine
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-6 text-[13px] font-semibold text-gray-900 tracking-wide">
              <Link href="/order-tracking" className="hover:text-[#E64103] transition-colors">Track Orders</Link>
              <a href={mockData.company.orderUrl} target="_blank" rel="noreferrer" className="hover:text-[#E64103] transition-colors">
                Order Online
              </a>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div
          id="header-sticky"
          className={`w-full transition-all duration-300 ${isHome ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
            }`}
        >
          <div className="container mx-auto px-6">
            {authError && <p role="alert">{authError}</p>}
            <div className="flex items-center justify-between h-[90px]">

              {/* Left: Logo & Nav */}
              <div className="flex items-center gap-12">
                {/* লোগো সাইজ বড় করা হয়েছে (h-16 md:h-20) */}
                <Link href="/" aria-label={mockData.company.name} className="shrink-0">
                  <img
                    src={LOGO_SRC}
                    alt={mockData.company.name}
                    className="h-[65px] md:h-[75px] w-auto object-contain"
                  />
                </Link>

                <div className="hidden xl:block">
                  <NavigationLinks />
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-5">

                {/* Icons */}
                <div className="flex items-center gap-1">
                  {user ? (
                    <>
                      <Link
                        href="/my-orders"
                        className="w-11 h-11 flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#E64103] transition-all"
                        aria-label="My orders"
                      >
                        <i className="fa-regular fa-box text-lg" />
                      </Link>
                      <button
                        type="button"
                        className="w-11 h-11 flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#E64103] transition-all"
                        aria-label={`Sign out ${user.name}`}
                        title={`Signed in as ${user.email}`}
                        onClick={async () => {
                          setAuthError("");
                          try {
                            await signOut();
                          } catch (error) {
                            setAuthError(
                              error instanceof Error ? error.message : "Sign-out failed.",
                            );
                          }
                        }}
                      >
                        <i className="fa-solid fa-arrow-right-from-bracket text-lg" />
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/sign-in"
                      className="w-11 h-11 flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#E64103] transition-all"
                      aria-label="Sign in"
                    >
                      <i className="fa-regular fa-user text-lg" />
                    </Link>
                  )}

                  <Link
                    href="/wishlist"
                    className="relative w-11 h-11 flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#E64103] transition-all"
                    aria-label={`Wishlist (${wishlistCount} items)`}
                  >
                    <i className="fa-regular fa-heart text-lg" />
                    <span className="absolute top-1.5 right-1.5 flex items-center justify-center w-4 h-4 bg-[#E64103] text-white text-[10px] font-bold rounded-full">
                      {wishlistCount}
                    </span>
                  </Link>

                  <Link
                    href="/shop-cart"
                    className="relative w-11 h-11 flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#E64103] transition-all"
                    aria-label={`Cart (${cartCount} items)`}
                  >
                    <i className="fa-regular fa-bag-shopping text-lg" />
                    <span className="absolute top-1.5 right-1.5 flex items-center justify-center w-4 h-4 bg-[#E64103] text-white text-[10px] font-bold rounded-full">
                      {cartCount}
                    </span>
                  </Link>
                </div>

                {/* CTA Button */}
                <a
                  href={mockData.company.orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center justify-center !bg-[#E64103] !text-white px-7 py-3 rounded-full text-sm font-bold tracking-wide hover:!bg-[#c93802] hover:shadow-lg hover:shadow-[#E64103]/30 transition-all duration-300"
                >
                  Order Online
                </a>

                {/* Mobile Hamburger */}
                <button
                  type="button"
                  className="xl:hidden w-11 h-11 flex items-center justify-center rounded-full bg-gray-50 text-gray-900 hover:bg-gray-100 transition-all"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <i className="fa-solid fa-bars-staggered text-xl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}