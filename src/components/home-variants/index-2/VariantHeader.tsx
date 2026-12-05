import Link from "next/link";
import VariantSelect from "@/components/home-variants/index-2/VariantSelect";

export default function VariantHeader() {
  return (
    <>
      
            <div className="preloader">
                <div className="loader"></div>
            </div>

            
            <button id="back-top" className="back-to-top">
                <i className="fa-regular fa-arrow-up"></i>
            </button>

            
            <div className="mouseCursor cursor-outer"></div>
            <div className="mouseCursor cursor-inner"></div>

            
            <div className="fix-area">
                <div className="offcanvas__info">
                    <div className="offcanvas__wrapper">
                        <div className="offcanvas__content">
                            <div className="offcanvas__top d-flex justify-content-between align-items-center">
                                <div className="offcanvas__logo">
                                    <Link href="/">
                                        <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                                    </Link>
                                </div>
                                <div className="offcanvas__close">
                                    <button>
                                        <i className="fa-thin fa-times"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="mobile-menu fix mean-container">
                                <nav className="mean-nav">
                                    <ul>
                                        <li><Link href="/">Home</Link></li>
                                        <li><Link href="/about">About Us</Link></li>
                                        <li><Link href="/menu">Our Menu</Link></li>
                                        <li><Link href="/shop">Shop</Link></li>
                                        <li><Link href="/news">News</Link></li>
                                        <li><Link href="/contact">Contact</Link></li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="shop-icon-right">
                                <Link href="/contact" className="shop-icon">
                                    <i className="fa-regular fa-user"></i>
                                </Link>
                                    <Link href="/wishlist" className="shop-icon">
                                    <i className="fa-regular fa-heart"></i>
                                    <span>5</span>
                                </Link>
                                    <Link href="/shop-cart" className="shop-icon">
                                    <i className="fa-regular fa-bag-shopping"></i>
                                    <span>2</span>
                                </Link>
                            </div>
                            <form action="#">
                                <input type="text" placeholder="What are you looking for?" />
                                <button type="submit"><i className="fa-regular fa-magnifying-glass"></i></button>
                            </form>
                           
                        </div>
                        <div className="social-icon-list">
                            <span className="follow-title">
                                Follow us:
                            </span>
                            <div className="social-icon d-flex align-items-center">
                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                <a href="#"><i className="fab fa-twitter"></i></a>
                                <a href="#"><i className="fab fa-vimeo-v"></i></a>
                                <a href="#"><i className="fab fa-pinterest-p"></i></a>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
            <div className="offcanvas__overlay"></div>

            
            <header className="header-section-2">
                <div className="header-top-sec">
                    <div className="container">
                         <div className="header-top-wrap">
                                <button className="array-prev">
                                    <i className="fa-regular fa-chevron-left"></i>
                                </button>
                                <div className="swiper head-top-slider">
                                    <div className="swiper-wrapper">
                                        <div className="swiper-slide">
                                            <p>FREE delivery & 40% Discount for next 3 orders! Place your 1st order in.</p>
                                        </div>
                                        <div className="swiper-slide">
                                            <p>FREE delivery & 40% Discount for next 3 orders! Place your 1st order in.</p>
                                        </div>
                                        <div className="swiper-slide">
                                            <p>FREE delivery & 40% Discount for next 3 orders! Place your 1st order in.</p>
                                        </div>
                                    </div>
                                </div>
                                 <button className="array-next">
                                    <i className="fa-regular fa-chevron-right"></i>
                                </button>
                            </div>
                    </div>
                </div>
                <div className="top-menu-area">
                    <div className="container">
                        <div className="middle-list-items">
                            <ul className="middle-list">
                                <li>
                                    <Link href="/about">About Us</Link>
                                </li>
                                <li>
                                    <Link href="/faq">FAQ</Link>
                                </li>
                                <li>
                                    <Link href="/shop-details">My account</Link>
                                </li>
                                <li>
                                    <Link href="/shop-cart">Order Tracking</Link>
                                </li>
                                <li>
                                    <span><img src="/assets/img/logo/vec2.png" alt="img" />Order now and get it within 15 min.!</span>
                                </li>
                            </ul>
                            <div className="middle-right">
                                <p className="number">
                                    Need Help? Call Us:  <a href="tel:+3930300002">+393 030 0002</a>
                                </p>
                                <Link href="/contact" className="link-text">Contact</Link>
                                <div className="flag-wrap">
                                    <div className="flag">
                                        <img src="/assets/img/flag.png" alt="flag" />
                                    </div>
                                    <VariantSelect className="single-select w-100" options={["EN", "AU", "NZ"]} />
                                </div>
                                <VariantSelect className="single-select price-list" options={["USD", "DLR", "UDX"]} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="middle-header">
                    <div className="container">
                        <div className="middle-header-items">
                            <Link href="/" className="main-logo">
                                <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                            </Link>
                            <div className="form-clt">
                                <p>Your Location</p>
                                <VariantSelect className="single-select" options={["Select a Location", "Location 1", "Location 2", "Location 3"]} />
                            </div>
                             <form action="#">
                                <input type="text" placeholder="What are you looking for?" />
                                <button type="submit"><i className="fa-regular fa-magnifying-glass"></i></button>
                            </form>
                             <div className="shop-icon-right">
                                <Link href="/contact" className="shop-icon">
                                    <i className="fa-regular fa-user"></i>
                                </Link>
                                <Link href="/shop-cart" className="shop-icon">
                                    <i className="fa-regular fa-bag-shopping"></i>
                                    <span>2</span>
                                </Link>
                                <p className="seller-text">
                                    % Best Seller <b>SALE</b>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="header-sticky" className="header-1 header-2">
                    <div className="container">
                        <div className="mega-menu-wrapper">
                            <div className="header-main">
                                <Link href="/" className="logo-1">
                                    <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                                </Link>
                                <div className="category-wrapper">
                                    <button className="category-btn">
                                        <span className="icon">
                                            <i className="fa-regular fa-bars"></i>
                                        </span>
                                        ALL CATEGORIES
                                        <span className="arrow">
                                            <i className="fas fa-chevron-down"></i>
                                        </span>
                                    </button>
                                    <div className="dis-text">
                                        TOTAL 78 PRODUCTS
                                    </div>
                                    <div className="category-dropdown">
                                        <ul>
                                            <li><Link href="/shop-details">Burgers</Link></li>
                                            <li><Link href="/shop-details">Pizza</Link></li>
                                            <li><Link href="/shop-details">Fast Food</Link></li>
                                            <li><Link href="/shop-details">Hot Dogs</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="header-right d-flex justify-content-end align-items-center">
                                     <div className="mean__menu-wrapper">
                                    <div className="main-menu">
                                        <nav id="mobile-menu">
                                            <ul>
                                                <li className="has-dropdown active menu-thumb">
                                                    <a href="javascript:void(0)">
                                                        Home 
                                                        <i className="fa-solid fa-chevron-down"></i>
                                                    </a>
                                                    <ul className="submenu has-homemenu">
                                                        <li>
                                                            <div className="homemenu-items">
                                                                <div className="row row-cols-xl-4 row-cols-md-2 row-cols-2">
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb">
                                                                            <img src="/assets/img/header/home-1.jpg" alt="img" />
                                                                            <div className="demo-button">
                                                                                <Link href="/" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                            <Link href="/" className="homemenu-title">
                                                                                Fast Food
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                        <img src="/assets/img/header/home-2.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-2" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                            <Link href="/index-2" className="homemenu-title">
                                                                                Pizza Restaurant
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-3.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-3" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                            <Link href="/index-3" className="homemenu-title">
                                                                            Food Delivery
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-4.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-4" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-4" className="homemenu-title">
                                                                                Burger Restaurant
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-5.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-5" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-5" className="homemenu-title">
                                                                                Ice Cream Shop
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-6.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-6" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-5" className="homemenu-title">
                                                                                Ice Cream Store
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-7.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-7" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-7" className="homemenu-title">
                                                                                Restaurent
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-8.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-8" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-8" className="homemenu-title">
                                                                                Coffee and Tea
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-9.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-9" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-9" className="homemenu-title">
                                                                                Food Delivery 02
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-10.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-10" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-10" className="homemenu-title">
                                                                                Juice Bar & Drinks
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="col homemenu">
                                                                        <div className="homemenu-thumb mb-15">
                                                                            <img src="/assets/img/header/home-11.jpg" alt="img" />
                                                                            <div className="demo-button ">
                                                                                <Link href="/index-11" className="theme-btn">
                                                                                    Demo page
                                                                                    <i className="fa-solid fa-arrow-up-right"></i>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="homemenu-content text-center">
                                                                                <Link href="/index-11" className="homemenu-title">
                                                                                Wine Bar Hard & Soft Drinks
                                                                            </Link>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </li>
                                                <li className="has-dropdown active d-xl-none">
                                                    <a href="javascript:void(0)" className="border-none">
                                                        Home
                                                    </a>
                                                    <ul className="submenu">
                                                        <li><Link href="/">Fast Food</Link></li>
                                                        <li><Link href="/index-2">Pizza Restaurant</Link></li>
                                                        <li><Link href="/index-3">Food Delivery</Link></li>
                                                        <li><Link href="/index-4">Burger Restaurant</Link></li>
                                                        <li><Link href="/index-5">Ice Cream Shop</Link></li>
                                                        <li><Link href="/index-6">Ice Cream Store</Link></li>
                                                        <li><Link href="/index-7">Restaurent</Link></li>
                                                        <li><Link href="/index-8">Coffee and Tea</Link></li>
                                                        <li><Link href="/index-9">Food Delivery 02</Link></li>
                                                        <li><Link href="/index-10">Juice Bar & Drinks</Link></li>
                                                        <li><Link href="/index-11">Wine Bar Hard & Soft Drinks</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link href="/menu">Menu</Link>
                                                </li>
                                                <li className="has-dropdown">
                                                    <a href="javascript:void(0)">
                                                        Pages
                                                        <i className="fa-solid fa-chevron-down"></i>
                                                    </a>
                                                    <ul className="submenu">
                                                        <li className="has-dropdown">
                                                            <a href="javascript:void(0)">
                                                                Our Chefs
                                                                <i className="fas fa-angle-right"></i>
                                                            </a>
                                                            <ul className="submenu">
                                                                <li><Link href="/team">Our Chefs</Link></li>
                                                                <li><Link href="/team-details">Chefs Details</Link></li>
                                                            </ul>
                                                        </li>  
                                                        <li><Link href="/history">Our History</Link></li>
                                                        <li><Link href="/reservation">Reservation</Link></li>
                                                        <li><Link href="/testimonial">Testimonial</Link></li>
                                                        <li><Link href="/gallery">Our Gallery</Link></li>
                                                        <li><Link href="/faq">faq Page</Link></li>
                                                        <li><Link href="/order-tracking">Order Tracking</Link></li>
                                                        <li><Link href="/view-order-tracking">View Tracking</Link></li>
                                                        <li><Link href="/privacy-policy">privacy policy</Link></li>
                                                        <li><Link href="/sign-up">Sign Up</Link></li>
                                                        <li><Link href="/sign-in">Sign In</Link></li>
                                                        <li><Link href="/forget-password">Forget Password</Link></li>
                                                        <li><Link href="/verify">Verify Email</Link></li>
                                                        <li><Link href="/new-password">New Password</Link></li>
                                                        <li><Link href="/coming-soon">Coming Soon</Link></li>
                                                        <li><Link href="/403">403 Error</Link></li>
                                                        <li><Link href="/500">500 Error</Link></li>
                                                        <li><Link href="/404">Error 404</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link href="/about">About</Link>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        Shop
                                                        <i className="fa-solid fa-chevron-down"></i>
                                                    </a>
                                                    <ul className="submenu">
                                                        <li><Link href="/shop">Shop Grid</Link></li>
                                                        <li><Link href="/shop-list">Shop List</Link></li>
                                                        <li><Link href="/shop-grid-sidebar">Shop Grid Sidebar</Link></li>
                                                        <li><Link href="/shop-list-sidebar">Shop List Sidebar</Link></li>
                                                        <li><Link href="/shop-details">Shop Details</Link></li>
                                                        <li><Link href="/shop-cart">Shop Cart</Link></li>
                                                        <li><Link href="/wishlist">Wishlist</Link></li>
                                                        <li><Link href="/checkout">Checkout</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0)">
                                                        Blog
                                                        <i className="fa-solid fa-chevron-down"></i>
                                                    </a>
                                                    <ul className="submenu">
                                                        <li><Link href="/news-grid">Blog Grid</Link></li>
                                                        <li><Link href="/news">Blog Standard</Link></li>
                                                        <li><Link href="/news-details">Blog Details</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link href="/contact">Contact</Link>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                </div>
                                    <div className="header__hamburger my-auto d-xl-none">
                                        <div className="sidebar__toggle">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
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
