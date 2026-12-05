"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useShop } from "@/components/shop/ShopProvider";
import Offcanvas from "./Offcanvas";

const pageLinks = [
  ["Our History", "history.html"],
  ["Reservation", "reservation.html"],
  ["Testimonial", "testimonial.html"],
  ["Our Gallery", "gallery.html"],
  ["FAQ Page", "faq.html"],
  ["Order Tracking", "order-tracking.html"],
  ["View Tracking", "view-order-tracking.html"],
  ["Privacy Policy", "privacy-policy.html"],
  ["Sign Up", "sign-up.html"],
  ["Sign In", "sign-in.html"],
  ["Forget Password", "forget-password.html"],
  ["Verify Email", "verify.html"],
  ["New Password", "new-password.html"],
  ["Coming Soon", "coming-soon.html"],
  ["403 Error", "403.html"],
  ["500 Error", "500.html"],
  ["Error 404", "404.html"],
];

const shopLinks = [
  ["Shop Grid", "shop.html"],
  ["Shop List", "shop-list.html"],
  ["Shop Grid Sidebar", "shop-grid-sidebar.html"],
  ["Shop List Sidebar", "shop-list-sidebar.html"],
  ["Shop Details", "shop-details.html"],
  ["Shop Cart", "shop-cart.html"],
  ["Wishlist", "wishlist.html"],
  ["Checkout", "checkout.html"],
];

const headerlessRoutes = new Set([
  "/",
  "/index-3",
  "/sign-in",
  "/sign-up",
  "/forget-password",
  "/new-password",
  "/verify",
  "/coming-soon",
  "/403",
  "/500",
]);

function LinkItems({ links }: { links: string[][] }) {
  const appRoutes: Record<string, string> = {
    "about.html": "/about",
    "contact.html": "/contact",
    "team.html": "/team",
    "team-details.html": "/team-details",
    "history.html": "/history",
    "testimonial.html": "/testimonial",
    "gallery.html": "/gallery",
    "faq.html": "/faq",
    "menu.html": "/menu",
    "reservation.html": "/reservation",
    "shop.html": "/shop",
    "shop-list.html": "/shop-list",
    "shop-grid-sidebar.html": "/shop-grid-sidebar",
    "shop-list-sidebar.html": "/shop-list-sidebar",
    "shop-details.html": "/shop-details",
    "shop-cart.html": "/shop-cart",
    "wishlist.html": "/wishlist",
    "checkout.html": "/checkout",
    "news-grid.html": "/news-grid",
    "news.html": "/news",
    "news-details.html": "/news-details",
    "sign-up.html": "/sign-up",
    "sign-in.html": "/sign-in",
    "forget-password.html": "/forget-password",
    "verify.html": "/verify",
    "new-password.html": "/new-password",
    "new-password-2.html": "/new-password-2",
    "order-tracking.html": "/order-tracking",
    "view-order-tracking.html": "/view-order-tracking",
    "privacy-policy.html": "/privacy-policy",
    "coming-soon.html": "/coming-soon",
    "403.html": "/403",
    "404.html": "/404",
    "500.html": "/500",
  };

  return (
    <>
      {links.map(([label, href]) => (
        <li key={href}>
          {appRoutes[href] ? (
            <Link href={appRoutes[href]}>{label}</Link>
          ) : (
            <a href={href}>{label}</a>
          )}
        </li>
      ))}
    </>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { cartCount, wishlistCount } = useShop();
  const pathname = usePathname();

  useEffect(() => {
    const updateStickyHeader = () => setIsSticky(window.scrollY > 250);
    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  if (pathname && headerlessRoutes.has(pathname)) return null;

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <header className="header-section">
        <div className="header-top-sec">
          <div className="container-fluid">
            <div className="header-one-top-wrap">
              <div className="logo-hides" />
              <div className="header-top-wrap">
                <button className="array-prev" type="button" aria-label="Previous announcement">
                  <i className="fa-regular fa-chevron-left" />
                </button>
                <div className="swiper head-top-slider">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <p>
                        FREE delivery &amp; 40% Discount for next 3 orders! Place
                        your 1st order in.
                      </p>
                    </div>
                  </div>
                </div>
                <button className="array-next" type="button" aria-label="Next announcement">
                  <i className="fa-regular fa-chevron-right" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="header-middle-sec d-none d-xl-block">
          <div className="head-line" />
          <div className="header-middle-wrap">
            <Link href="/" className="main-logo">
              <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
            </Link>
            <div className="header-middle-items">
              <div className="middle-list-items">
                <ul className="middle-list">
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/faq">FAQ</Link></li>
                  <li><Link href="/sign-in">My account</Link></li>
                  <li><Link href="/order-tracking">Order Tracking</Link></li>
                  <li>
                    <span>
                      <img src="/assets/img/logo/vec.png" alt="" />
                      Order now and get it within 15 min.!
                    </span>
                  </li>
                </ul>
                <div className="middle-right">
                  <Link href="/contact" className="link-text">Contact</Link>
                  <div className="flag-wrap">
                    <div className="flag">
                      <img src="/assets/img/flag.png" alt="Flag" />
                    </div>
                    <select className="single-select w-100" aria-label="Language">
                      <option>EN</option>
                      <option>AU</option>
                      <option>NZ</option>
                    </select>
                  </div>
                  <select className="single-select price-list w-100" aria-label="Currency">
                    <option>USD</option>
                    <option>DLR</option>
                    <option>UDX</option>
                  </select>
                </div>
              </div>
              <div className="head-form-items">
                <form action="#">
                  <input type="text" placeholder="What are you looking for?" />
                  <button type="submit" aria-label="Search">
                    <i className="fa-regular fa-magnifying-glass" />
                  </button>
                </form>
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
                  <div className="order-info">
                    <div className="icon">
                      <img src="/assets/img/order.png" alt="" />
                    </div>
                    <div className="info-cont">
                      <p>For Order</p>
                      <a href="tel:2341096666">(234) 109-6666</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          id="header-sticky"
          className={`header-1 header-1-sticky${isSticky ? " sticky" : ""}`}
        >
          <div className="container-fluid">
            <div className="mega-menu-wrapper">
              <div className="header-main">
                <Link href="/" className="logo-1">
                  <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                </Link>
                <div className="logo-itemsss">
                  <div className="logo-hides" />
                  <div className="mean__menu-wrapper">
                    <div className="main-menu">
                      <nav id="mobile-menu" aria-label="Main navigation">
                        <ul>
                          <li><Link href="/">Home</Link></li>
                          <li><Link href="/menu">Menu</Link></li>
                          <li className="has-dropdown">
                            <a href="#" onClick={(event) => event.preventDefault()}>
                              Pages <i className="fa-solid fa-chevron-down" />
                            </a>
                            <ul className="submenu">
                              <li className="has-dropdown">
                                <a href="#" onClick={(event) => event.preventDefault()}>
                                  Our Chefs <i className="fas fa-angle-right" />
                                </a>
                                <ul className="submenu">
                                  <li><Link href="/team">Our Chefs</Link></li>
                                  <li><Link href="/team-details">Chefs Details</Link></li>
                                </ul>
                              </li>
                              <LinkItems links={pageLinks} />
                            </ul>
                          </li>
                          <li><Link href="/about">About</Link></li>
                          <li className="has-dropdown">
                            <a href="#" onClick={(event) => event.preventDefault()}>
                              Shop <i className="fa-solid fa-chevron-down" />
                            </a>
                            <ul className="submenu">
                              <LinkItems links={shopLinks} />
                            </ul>
                          </li>
                          <li className="has-dropdown">
                            <a href="#" onClick={(event) => event.preventDefault()}>
                              Blog <i className="fa-solid fa-chevron-down" />
                            </a>
                            <ul className="submenu">
                              <LinkItems
                                links={[
                                  ["Blog Grid", "news-grid.html"],
                                  ["Blog Standard", "news.html"],
                                  ["Blog Details", "news-details.html"],
                                ]}
                              />
                            </ul>
                          </li>
                          <li><Link href="/contact">Contact</Link></li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                </div>
                <div className="header-right d-flex justify-content-end align-items-center">
                  <p className="seller-text">
                    % Best Seller <b>SALE</b>
                  </p>
                  <div className="header__hamburger my-auto d-xl-none">
                    <button
                      className="sidebar__toggle"
                      type="button"
                      aria-label={menuOpen ? "Close menu" : "Open menu"}
                      aria-expanded={menuOpen}
                      onClick={() => setMenuOpen((value) => !value)}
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
