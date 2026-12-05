import Link from "next/link";

export default function Index4FoodMenu() {
  return (
    <>
<section className="food-menu-section-4 section-padding fix">
                        <div className="container">
                            <div className="food-menu-wrapper-4">
                                <div className="row g-4">
                                    <div className="col-lg-6">
                                        <div className="food-menu-box-items-4 bg-cover wow fadeInUp" data-wow-delay=".3s" style={{ backgroundImage: "url('/assets/img/home-4/food-bg-1.jpg')" }}>
                                            <div className="content">
                                                <h2 className="title">
                                                    Delicious <br /> Pizza
                                                </h2>
                                                <p className="text">
                                                    PHENOMENON BURGER TASTE
                                                </p>
                                                <h3 className="price">$19-$99 <span>$39.99</span></h3>
                                                <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                            </div>
                                            <div className="burger-image">
                                                <img src="/assets/img/home-4/pizza-4.png" alt="img" />
                                            </div>
                                            <div className="discount-boxx">
                                                    <img src="/assets/img/home-4/circle.png" alt="img" />
                                                    <div className="cont">
                                                        <p>ONLY</p>
                                                        <span>$19</span>
                                                    </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="food-menu-bg-box-4 bg-cover wow fadeInUp" data-wow-delay=".5s" style={{ backgroundImage: "url('/assets/img/home-4/food-bg-2.jpg')" }}>
                                            <div className="thumb">
                                                <img src="/assets/img/home-4/menu.png" alt="img" />
                                            </div>
                                            <div className="burger-imagee">
                                                <img src="/assets/img/home-4/burger-4.png" alt="img" />
                                            </div>
                                        </div>
                                        <div className="food-menu-bgg-box-4 bg-cover wow fadeInUp" data-wow-delay=".7s" style={{ backgroundImage: "url('/assets/img/home-4/food-bg-3.jpg')" }}>
                                            <div className="cont">
                                                <span>Special Menu</span>
                                                <h2>Chessey Pizza</h2>
                                                <h3>CHEF SPECIAL</h3>
                                                <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                            </div>
                                            <div className="chicken-imagee">
                                                <img src="/assets/img/home-4/chicken.png" alt="img" />
                                            </div>
                                            <div className="tomato">
                                                <img src="/assets/img/home-4/tomato.png" alt="img" />
                                            </div>
                                            <div className="shape">
                                                <img src="/assets/img/home-4/shape-1.png" alt="img" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="food-menu-bottom">
                                    <div className="shape-image wow fadeInUp" data-wow-delay=".3s">
                                        <img src="/assets/img/home-4/shape-2.png" alt="img" />
                                        <span>50% Discount Offer</span>
                                    </div>
                                    <p className="wow fadeInUp" data-wow-delay=".7s">
                                        If you’re having a meeting, working late at night and need an extra push.Let us know and we will be there
                                    </p>
                                    <Link href="/shop" className="theme-btn  small-btn wow fadeInUp" data-wow-delay=".7s">Browse Offers
                                        <i className="fa-regular fa-arrow-up-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
