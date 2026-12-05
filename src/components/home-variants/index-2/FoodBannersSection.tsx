import Link from "next/link";

export default function FoodBannersSection() {
  return (
    <>
      <section className="footer-banner-two-sec fix section-padding">
                        <div className="burger-shape">
                            <img src="/assets/img/home-2/burger-shape.png" alt="img" />
                        </div>
                        <div className="pizza-1">
                            <img src="/assets/img/home-2/pizza-shape.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="row g-4">
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="food-banner-items-two bg-cover" style={{ "backgroundImage": "url('/assets/img/home-2/food-banner-bg.jpg')" }}>
                                        <div className="line-1">
                                            <img src="/assets/img/home-1/line-3.png" alt="img" />
                                        </div>
                                        <div className="chili-shape">
                                            <img src="/assets/img/home-2/chili-shape.png" alt="img" />
                                        </div>
                                        <div className="shape2">
                                            <img src="/assets/img/home-2/shape2.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <span className="menu-text">Special Menu</span>
                                            <h2>Special Offer</h2>
                                            <p>
                                                The mouth-watering aroma of <br className="d-block" /> sizzling burgers now fills
                                            </p>
                                            <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                        </div>
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/ciken-fry.png" alt="img" />
                                            <div className="shape">
                                                <img src="/assets/img/home-2/shape1.png" alt="img" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="food-banner-items-three bg-cover" style={{ "backgroundImage": "url('/assets/img/home-2/food-banner-bg-2.jpg')" }}>
                                        <div className="line-1">
                                            <img src="/assets/img/home-1/line-3.png" alt="img" />
                                        </div>
                                        <div className="content-2">
                                            <span className="sub-text">
                                                Today’s
                                            </span>
                                            <h2>
                                                Special <br />
                                                <span> Food Menu</span>
                                            </h2>
                                            <p>This Weekend Only</p>
                                        </div>
                                        <div className="info-items">
                                            <span>24/7 Support center</span>
                                            <a href="tel:+17189044450" className="number">+1 718-904-4450</a>
                                        </div>
                                        <div className="burger-image">
                                            <img src="/assets/img/home-2/burger-image.png" alt="img" />
                                        </div>
                                        <div className="tomato-shape">
                                            <img src="/assets/img/home-2/tomato-shape.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
