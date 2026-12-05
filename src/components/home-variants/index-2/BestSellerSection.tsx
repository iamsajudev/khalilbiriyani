import Link from "next/link";

export default function BestSellerSection() {
  return (
    <>
      <section className="best-seller-setion-two fix section-padding pt-0">
                        <div className="shape-1 bz-gsap-animate-circle d-none d-xxl-block">
                            <img src="/assets/img/home-2/shape-12.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Best Seller</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                 Our Best Seller Foods
                                </h2>
                                <div className="sec-line mt-3 mb-0">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="row row-cols-xl-5 row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1">
                                <div className="col wow fadeInUp">
                                    <div className="best-seller-box-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/best-seller-1.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <div className="star">
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-light fa-star"></i>
                                            </div>
                                            <h3 className="title">
                                                <Link href="/shop-details">Crunchy Fish Burger</Link>
                                            </h3>
                                            <span className="price">$05.00</span>
                                            <div className="line-1"></div>
                                            <Link href="/shop-cart" className="cart-btn">ADD TO CART <i className="fa-regular fa-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col wow fadeInUp" data-wow-delay=".2s">
                                    <div className="best-seller-box-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/best-seller-2.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <div className="star">
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-light fa-star"></i>
                                            </div>
                                            <h3 className="title">
                                                <Link href="/shop-details">BBQ Chicken Pizza</Link>
                                            </h3>
                                            <span className="price">$09.00</span>
                                            <div className="line-1"></div>
                                            <Link href="/shop-cart" className="cart-btn">ADD TO CART <i className="fa-regular fa-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col wow fadeInUp" data-wow-delay=".4s">
                                    <div className="best-seller-box-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/best-seller-3.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <div className="star">
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-light fa-star"></i>
                                            </div>
                                            <h3 className="title">
                                                <Link href="/shop-details">Classic Chicken Tacos</Link>
                                            </h3>
                                            <span className="price">$12.00</span>
                                            <div className="line-1"></div>
                                            <Link href="/shop-cart" className="cart-btn">ADD TO CART <i className="fa-regular fa-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col wow fadeInUp" data-wow-delay=".6s">
                                    <div className="best-seller-box-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/best-seller-4.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <div className="star">
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-light fa-star"></i>
                                            </div>
                                            <h3 className="title">
                                                <Link href="/shop-details">Classic Chicken Tacos</Link>
                                            </h3>
                                            <span className="price">$09.00</span>
                                            <div className="line-1"></div>
                                            <Link href="/shop-cart" className="cart-btn">ADD TO CART <i className="fa-regular fa-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col wow fadeInUp" data-wow-delay=".8s">
                                    <div className="best-seller-box-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/best-seller-5.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <div className="star">
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-etch fa-solid fa-star"></i>
                                                <i className="fa-light fa-star"></i>
                                            </div>
                                            <h3 className="title">
                                                <Link href="/shop-details">Spicy Chicken Roll</Link>
                                            </h3>
                                            <span className="price">$24.00</span>
                                            <div className="line-1"></div>
                                            <Link href="/shop-cart" className="cart-btn">ADD TO CART <i className="fa-regular fa-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="product-btn text-center mt-5 wow fadeInUp" data-wow-delay=".3s">
                                <Link href="/shop" className="theme-btn small-btn">View All Products <i className="fa-light fa-arrow-up-right"></i></Link>
                            </div>
                        </div>
                    </section>
    </>
  );
}
