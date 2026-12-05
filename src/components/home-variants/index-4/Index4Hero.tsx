import Link from "next/link";

export default function Index4Hero() {
  return (
    <>
<section className="hero-section hero-4 hero-ptb image-distortion p-relative z-index-1" data-background="/assets/img/home-4/hero-bg.jpg" style={{ backgroundImage: "url('/assets/img/home-4/hero-bg.jpg')" }}>
                        <div className="bg-shape">
                            <img src="/assets/img/home-4/hero-shape.png" alt="img" />
                        </div>
                        <div className="arrow float-bob-y">
                            <img src="/assets/img/home-4/arrow.png" alt="img" />
                        </div>
                        <div className="discount-box">
                                <img src="/assets/img/home-4/circle.png" alt="img" />
                                <div className="cont">
                                    <p>ONLY</p>
                                    <span>$19</span>
                                </div>
                        </div>
                        <span className="text">Burger</span>
                         <div className="swiper hero-slider">
                            <div className="swiper-wrapper">
                                <div className="swiper-slide">
                                    <div className="hero-slider-items">
                                    <div className="container">
                                            <div className="row g-4 align-items-center">
                                                <div className="col-lg-6 order-2 order-lg-1">
                                                    <div className="hero-image">
                                                        <img src="/assets/img/home-4/burger-3.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 order-1 order-lg-2">
                                                    <div className="hero-content">
                                                        <span className="hero-sub">3-topping* Burger</span>
                                                        <h1 className="hero-title tz-split-1 hero_title">
                                                            yummy <br /> burgers
                                                        </h1>
                                                        <p>Welcome to our culinary sanctuary, where every dish tells a <br /> story every bite is an adventure.</p>
                                                        <div className="hero-btn">
                                                            <Link href="/shop-details" className="theme-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-slide">
                                    <div className="hero-slider-items">
                                    <div className="container">
                                            <div className="row g-4 align-items-center">
                                                <div className="col-lg-6 order-2 order-lg-1">
                                                    <div className="hero-image">
                                                        <img src="/assets/img/home-4/burger-3.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 order-1 order-lg-2">
                                                    <div className="hero-content">
                                                        <span className="hero-sub">3-topping* Burger</span>
                                                        <h1 className="hero-title tz-split-1 hero_title">
                                                            yummy <br /> burgers
                                                        </h1>
                                                        <p>Welcome to our culinary sanctuary, where every dish tells a <br /> story every bite is an adventure.</p>
                                                        <div className="hero-btn">
                                                            <Link href="/shop-details" className="theme-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-slide">
                                    <div className="hero-slider-items">
                                    <div className="container">
                                            <div className="row g-4 align-items-center">
                                                <div className="col-lg-6 order-2 order-lg-1">
                                                    <div className="hero-image">
                                                        <img src="/assets/img/home-4/burger-3.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 order-1 order-lg-2">
                                                    <div className="hero-content">
                                                        <span className="hero-sub">3-topping* Burger</span>
                                                        <h1 className="hero-title tz-split-1 hero_title">
                                                            yummy <br /> burgers
                                                        </h1>
                                                        <p>Welcome to our culinary sanctuary, where every dish tells a <br /> story every bite is an adventure.</p>
                                                        <div className="hero-btn">
                                                            <Link href="/shop-details" className="theme-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="arrow-button">
                            <button className="array-prev">
                               <img src="/assets/img/home-4/icon/03.svg" alt="img" />
                            </button>
                            <button className="array-next">
                                <img src="/assets/img/home-4/icon/04.svg" alt="img" />
                            </button>
                        </div>
                    </section>
    </>
  );
}
