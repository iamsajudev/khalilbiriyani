"use client";

import Link from "next/link";

export default function Index3Header() {
  return (
    <>
      <div className={"preloader"}>
        <div className={"loader"} />
      </div>
      <button id={"back-top"} className={"back-to-top"}>
        <i className={"fa-regular fa-arrow-up"} />
      </button>
      <div className={"mouseCursor cursor-outer"} />
      <div className={"mouseCursor cursor-inner"} />
      <div className={"fix-area"}>
        <div className={"offcanvas__info"}>
          <div className={"offcanvas__wrapper"}>
            <div className={"offcanvas__content"}>
              <div className={"offcanvas__top d-flex justify-content-between align-items-center"}>
                <div className={"offcanvas__logo"}>
                  <Link href={"/"}>
                    <img src={"/assets/img/logo/khalilbiriyani.svg"} alt={"KhalilBiriyani"} />
                  </Link>
                </div>
                <div className={"offcanvas__close"}>
                  <button>
                    <i className={"fa-thin fa-times"} />
                  </button>
                </div>
              </div>
              <div className={"mobile-menu fix"} />
              <div className={"shop-icon-right"}>
                <Link href={"/contact"} className={"shop-icon"}>
                  <i className={"fa-regular fa-user"} />
                </Link>
                <Link href={"/wishlist"} className={"shop-icon"}>
                  <i className={"fa-regular fa-heart"} />
                  <span>
                    5
                  </span>
                </Link>
                <Link href={"/shop-cart"} className={"shop-icon"}>
                  <i className={"fa-regular fa-bag-shopping"} />
                  <span>
                    2
                  </span>
                </Link>
              </div>
              <form action={"#"}>
                <input type={"text"} placeholder={"What are you looking for?"} />
                <button type={"submit"}>
                  <i className={"fa-regular fa-magnifying-glass"} />
                </button>
              </form>
            </div>
            <div className={"social-icon-list"}>
              <span className={"follow-title"}>
                 Follow us: 
              </span>
              <div className={"social-icon d-flex align-items-center"}>
                <a href={"#"}>
                  <i className={"fab fa-facebook-f"} />
                </a>
                <a href={"#"}>
                  <i className={"fab fa-twitter"} />
                </a>
                <a href={"#"}>
                  <i className={"fab fa-vimeo-v"} />
                </a>
                <a href={"#"}>
                  <i className={"fab fa-pinterest-p"} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"offcanvas__overlay"} />
      <header id={"header-sticky"} className={"header-3"}>
      <div className={"container"}>
        <div className={"mega-menu-wrapper"}>
          <div className={"header-main"}>
            <div className={"header-left"}>
              <Link href={"/"} className={"logo-1"}>
                <img src={"/assets/img/logo/khalilbiriyani.svg"} alt={"KhalilBiriyani"} />
              </Link>
              <div className={"mean__menu-wrapper"}>
                <div className={"main-menu"}>
                  <nav id={"mobile-menu"}>
                    <ul>
                      <li>
                        <Link href={"/"}>Home</Link>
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
                <Link href={"/contact"} className={"shop-icon"}>
                  <i className={"fa-regular fa-user"} />
                </Link>
                <Link href={"/shop-cart"} className={"shop-icon"}>
                  <i className={"fa-regular fa-bag-shopping"} />
                  <span>
                    2
                  </span>
                </Link>
              </div>
              <Link href={"/contact"} className={"theme-btn small-btn"}>
                Reserve Table 
                <i className={"fa-regular fa-arrow-up-right"} />
              </Link>
              <div className={"header__hamburger my-auto d-xl-none"}>
                <div className={"sidebar__toggle"}>
                  <span />
                  <span />
                  <span />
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
