import Link from "next/link";

export default function BestFoodMenuSection() {
  return (
    <>
      <section className="best-food-menu-two fix section-padding pt-0">
                        <div className="shape">
                            <img src="/assets/img/home-2/shape8.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center mb-0">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Best Food Menu</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                   Our Best Foods Menus
                                </h2>
                                <div className="sec-line mt-3">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="row g-3">
                                <div className="col-xl-3 cols-item-1 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                    <ul className="best-food-menu-list-two">
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-1.png" alt="img" />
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
                                                    Hot Chicken Nuggets
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-2.png" alt="img" />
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
                                                   Grilled Chicken Sub
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-3.png" alt="img" />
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
                                                  Deluxe Club Sandwich
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-xl-6 cols-item-3 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="best-food-menu-wrap-two bg-cover" style={{ "backgroundImage": "url('/assets/img/home-2/food-menu-bg.jpg')" }}>
                                        <div className="content">
                                            <h2 className="title">
                                                Special <br /> Biryani
                                            </h2>
                                            <p className="text">
                                                PHENOMENON BURGER TASTE
                                            </p>
                                            <div className="price-items">
                                                <span>$19.99</span>
                                                <p>
                                                    $39.99
                                                </p>
                                            </div>
                                            <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                        </div>
                                        <div className="rice-image">
                                            <img src="/assets/img/home-2/rice.png" alt="img" />
                                            <div className="discount">
                                                <img src="/assets/img/home-2/discount.png" alt="img" />
                                            </div>
                                        </div>
                                        <div className="bg-shape">
                                            <img src="/assets/img/home-2/bg-shape-1.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 cols-item-2 col-lg-6 wow fadeInUp" data-wow-delay=".7s">
                                    <ul className="best-food-menu-list-two">
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-4.png" alt="img" />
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
                                                   Cheesy Garlic Bread
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-5.png" alt="img" />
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
                                                  Happy Lunch Combo
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="thumb">
                                                <img src="/assets/img/home-2/best-menu-6.png" alt="img" />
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
                                                  Crunchy Fish Burger
                                                </h3>
                                                <div className="price-list">
                                                    <span>£14.90</span>
                                                    <Link href="/shop-cart" className="cart-icon">
                                                        <i className="fa-solid fa-basket-shopping"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="bottom-text wow fadeInUp" data-wow-delay=".9s">
                                <p>
                                    KhalilBiriyani serves aromatic biryani and freshly prepared favorites made with quality ingredients and traditional recipes.
                                </p>
                                <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                            </div>
                        </div>
                    </section>
    </>
  );
}
