"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Offcanvas from "@/components/layout/Offcanvas";
import { useShop } from "@/components/shop/ShopProvider";
import { useAuthStore } from "@/stores/auth-store";
import mockData from "@/data/mock-data.json";

function NavigationLinks() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/menu">Menu</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/shop">Shop</Link></li>
        <li><Link href="/news">Blog</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useShop();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const isHome = pathname === "/" || /^\/index-\d+$/.test(pathname);

  useEffect(() => {
    const stickyHeader = document.getElementById("header-sticky");
    const updateStickyHeader = () => {
      stickyHeader?.classList.toggle("sticky", window.scrollY > 250);
    };

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  const accountAction = user ? (
    <button
      type="button"
      className="shop-icon"
      aria-label={`Sign out ${user.name}`}
      title={`Signed in as ${user.email}. Click to sign out.`}
      onClick={signOut}
    >
      <i className="fa-solid fa-arrow-right-from-bracket" />
    </button>
  ) : (
    <Link href="/sign-in" className="shop-icon" aria-label="Sign in">
      <i className="fa-regular fa-user" />
    </Link>
  );

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <header className={`header-section-9 site-header${isHome ? " site-header-home" : " site-header-inner"}`}>
        <div className="header-top-9 site-header-top">
          <div className="container container-2">
            <div className="header-top-wrap-10">
              <ul className="top-list">
                <li>
                  <i className="fa-regular fa-phone" />
                  <a href={`tel:${mockData.company.phone}`}>{mockData.company.phoneDisplay}</a>
                </li>
                <li>
                  <i className="fa-regular fa-utensils" />
                  <a href={mockData.company.menuUrl} target="_blank" rel="noreferrer">Authentic Bangladeshi cuisine</a>
                </li>
              </ul>
              <div className="top-text">{mockData.company.tagline}</div>
              <div className="middle-right">
                <Link className="link-text" href="/order-tracking">Track Orders</Link>
                <a className="link-text" href={mockData.company.orderUrl} target="_blank" rel="noreferrer">Order Online</a>
              </div>
            </div>
          </div>
        </div>

        <div className="header-middle-sec-nine site-header-middle">
          <div className="container">
            <div className="header-middle-nine">
              <div className="middle-left-items">
                <Link href="/" className="main-logo" aria-label={mockData.company.name}>
                  <img src="/assets/img/logo/khalilbiriyani.svg" alt={mockData.company.name} />
                </Link>
                <form className="search-box" action="/shop" method="get" role="search">
                  <input name="q" type="search" placeholder="Search our menu" aria-label="Search our menu" />
                  <span className="linssss" />
                  <button className="search-btn theme-btn" type="submit">Search</button>
                </form>
              </div>
              <div className="header-rights d-flex justify-content-end align-items-center">
                <div className="shop-icon-right site-header-icons">
                  {accountAction}
                  <Link href="/wishlist" className="shop-icon style-2" aria-label="Wishlist">
                    <i className="fa-regular fa-heart" />
                    <span>{wishlistCount}</span>
                  </Link>
                  <Link href="/shop-cart" className="shop-icon" aria-label="Cart">
                    <i className="fa-regular fa-bag-shopping" />
                    <span>{cartCount}</span>
                  </Link>
                </div>
                <a className="theme-btn" href={mockData.company.orderUrl} target="_blank" rel="noreferrer">Order Online</a>
              </div>
            </div>
          </div>
        </div>

        <div id="header-sticky" className="header-9 site-header-nav">
          <div className="container">
            <div className="mega-menu-wrapper">
              <div className="header-main">
                <div className="header-left">
                  <Link href="/" className="logo-1" aria-label={mockData.company.name}>
                    <img src="/assets/img/logo/khalilbiriyani.svg" alt={mockData.company.name} />
                  </Link>
                  <div className="category-wrapper">
                    <Link className="category-btn" href="/menu">
                      <span className="icon"><i className="fa-regular fa-bars" /></span>
                      Our Menu
                    </Link>
                  </div>
                  <div className="mean__menu-wrapper">
                    <div className="main-menu">
                      <NavigationLinks />
                    </div>
                  </div>
                </div>
                <div className="header-right d-flex justify-content-end align-items-center">
                  <div className="header__hamburger my-auto d-xl-none">
                    <button
                      type="button"
                      className="sidebar__toggle"
                      aria-label={menuOpen ? "Close menu" : "Open menu"}
                      aria-expanded={menuOpen}
                      onClick={() => setMenuOpen((open) => !open)}
                    >
                      <span />
                      <span />
                      <span />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
