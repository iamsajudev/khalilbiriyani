"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Offcanvas from "@/components/layout/Offcanvas";
import { useShop } from "@/components/shop/ShopProvider";
import { useAuthStore } from "@/stores/auth-store";
import mockData from "@/data/mock-data.json";

const homeVariants = [
  "Fast Food",
  "Pizza Restaurant",
  "Food Delivery",
  "Burger Restaurant",
  "Ice Cream",
  "Ice Cream Shop",
  "Daily Specials",
  "Coffee & Tea",
  "Food Delivery",
  "Healthy Food",
  "Drinks & Nights",
].map((title, index) => {
  const number = index + 1;
  const filename = number === 1 ? "index.html" : `index-${number}.html`;

  return {
    title: `Home ${number} · ${title}`,
    href: `/foodies/${filename}`,
    preview: `/foodies/assets/img/header/home-${number}.jpg`,
  };
});

export default function Index3Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useShop();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const isHome =
    pathname === "/" || pathname === "/index-3" || pathname === "/index-4";

  useEffect(() => {
    const updateStickyHeader = () => {
      document
        .getElementById("header-sticky")
        ?.classList.toggle("sticky", window.scrollY > 250);
    };

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyHeader);
  }, []);

  return (
    <>
      <Offcanvas isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <header
        id={"header-sticky"}
        className={`header-3${isHome ? "" : " header-3-inner"}`}
      >
      <div className={"container"}>
        <div className={"mega-menu-wrapper"}>
          <div className={"header-main pt-0"}>
            <div className={"header-left"}>
              <Link href={"/"} className={"logo-1"}>
                <img src={"/assets/img/logo/mainlogo.svg"} alt={"KhalilBiriyani"}  className="w-30"/>
              </Link>
              <div className={"mean__menu-wrapper"}>
                <div className={"main-menu"}>
                  <nav id={"mobile-menu"}>
                    <ul>
                      <li className="has-dropdown home-variants-nav">
                        <Link href="/">
                          Home <i className="fa-solid fa-chevron-down" />
                        </Link>
                        <ul className="submenu home-variants-menu">
                          {homeVariants.map(({ title, href, preview }) => (
                            <li key={href}>
                              <Link href={href} className="home-variant-card">
                                <span className="home-variant-preview">
                                  <Image src={preview} alt="" width={320} height={180} />
                                </span>
                                <span className="home-variant-title">{title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                      <li>
                        <Link href={"/menu"}>
                          Menu
                        </Link>
                      </li>
                      <li className={"has-dropdown"}>
                        <a onClick={(event) => event.preventDefault()} href={"#"}>
                           Pages 
                          <i className={"fa-solid fa-chevron-down"} />
                        </a>
                        <ul className={"submenu"}>
                          <li className={"has-dropdown"}>
                            <a onClick={(event) => event.preventDefault()} href={"#"}>
                               Our Chefs 
                              <i className={"fas fa-angle-right"} />
                            </a>
                            <ul className={"submenu"}>
                              <li>
                                <Link href={"/team"}>
                                  Our Chefs
                                </Link>
                              </li>
                              <li>
                                <Link href={"/team-details"}>
                                  Chefs Details
                                </Link>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <Link href={"/history"}>
                              Our History
                            </Link>
                          </li>
                          <li>
                            <Link href={"/reservation"}>
                              Reservation
                            </Link>
                          </li>
                          <li>
                            <Link href={"/testimonial"}>
                              Testimonial
                            </Link>
                          </li>
                          <li>
                            <Link href={"/gallery"}>
                              Our Gallery
                            </Link>
                          </li>
                          <li>
                            <Link href={"/faq"}>
                              faq Page
                            </Link>
                          </li>
                          <li>
                            <Link href={"/order-tracking"}>
                              Order Tracking
                            </Link>
                          </li>
                          <li>
                            <Link href={"/view-order-tracking"}>
                              View Tracking
                            </Link>
                          </li>
                          <li>
                            <Link href={"/privacy-policy"}>
                              privacy policy
                            </Link>
                          </li>
                          <li>
                            <Link href={"/sign-up"}>
                              Sign Up
                            </Link>
                          </li>
                          <li>
                            <Link href={"/sign-in"}>
                              Sign In
                            </Link>
                          </li>
                          <li>
                            <Link href={"/forget-password"}>
                              Forget Password
                            </Link>
                          </li>
                          <li>
                            <Link href={"/verify"}>
                              Verify Email
                            </Link>
                          </li>
                          <li>
                            <Link href={"/new-password"}>
                              New Password
                            </Link>
                          </li>
                          <li>
                            <Link href={"/coming-soon"}>
                              Coming Soon
                            </Link>
                          </li>
                          <li>
                            <Link href={"/403"}>
                              403 Error
                            </Link>
                          </li>
                          <li>
                            <Link href={"/500"}>
                              500 Error
                            </Link>
                          </li>
                          <li>
                            <Link href={"/404"}>
                              Error 404
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <Link href={"/about"}>
                          About
                        </Link>
                      </li>
                      <li>
                        <a onClick={(event) => event.preventDefault()} href={"#"}>
                           Shop 
                          <i className={"fa-solid fa-chevron-down"} />
                        </a>
                        <ul className={"submenu"}>
                          <li>
                            <Link href={"/shop"}>
                              Shop Grid
                            </Link>
                          </li>
                          <li>
                            <Link href={"/shop-list"}>
                              Shop List
                            </Link>
                          </li>
                          <li>
                            <Link href={"/shop-grid-sidebar"}>
                              Shop Grid Sidebar
                            </Link>
                          </li>
                          <li>
                            <Link href={"/shop-list-sidebar"}>
                              Shop List Sidebar
                            </Link>
                          </li>
                          <li>
                            <Link href={"/shop-details"}>
                              Shop Details
                            </Link>
                          </li>
                          <li>
                            <Link href={"/shop-cart"}>
                              Shop Cart
                            </Link>
                          </li>
                          <li>
                            <Link href={"/wishlist"}>
                              Wishlist
                            </Link>
                          </li>
                          <li>
                            <Link href={"/checkout"}>
                              Checkout
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <a onClick={(event) => event.preventDefault()} href={"#"}>
                           Blog 
                          <i className={"fa-solid fa-chevron-down"} />
                        </a>
                        <ul className={"submenu"}>
                          <li>
                            <Link href={"/news-grid"}>
                              Blog Grid
                            </Link>
                          </li>
                          <li>
                            <Link href={"/news"}>
                              Blog Standard
                            </Link>
                          </li>
                          <li>
                            <Link href={"/news-details"}>
                              Blog Details
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <Link href={"/contact"}>
                          Contact
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
            <div className={"header-right d-flex justify-content-end align-items-center"}>
              <div className={"shop-icon-right"}>
                {user ? (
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
                )}
                <Link href={"/shop-cart"} className={"shop-icon"}>
                  <i className={"fa-regular fa-bag-shopping"} />
                  <span>{cartCount}</span>
                </Link>
              </div>
              <a
                href={mockData.company.orderUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn small-btn"
              >
                Order online
                <i className="fa-regular fa-arrow-up-right" />
              </a>
              <div className={"header__hamburger my-auto d-xl-none"}>
                <button
                  type="button"
                  className={"sidebar__toggle"}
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
      </header>
    </>
  );
}
