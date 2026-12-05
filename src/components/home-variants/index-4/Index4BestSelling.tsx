import Link from "next/link";

export default function Index4BestSelling() {
  return (
    <>
<section className="best-selling-food-section section-padding pt-0 fix">
                        <div className="container">
                            <div className="section-title text-center mb-0">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Best Food Menu</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                   Our Best Selling Food
                                </h2>
                                <div className="sec-line mt-3 mb-4">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="row g-4">
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-1.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Soda Lemon Juice</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$09</span>
                                        </div>
                                    </div>
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-2.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Hot Chicken Pizza</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$17</span>
                                        </div>
                                    </div>
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-3.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Spicy Chicken Grill</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$09</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-4.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Chicken Black Grill</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$21</span>
                                        </div>
                                    </div>
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-5.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Spicy Chicken Sandwitch</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$25</span>
                                        </div>
                                    </div>
                                    <div className="best-food-selling-item-4">
                                        <div className="thumb">
                                            <img src="/assets/img/home-4/food-6.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h3 className="title">Soda Orange Juice</h3>
                                            <p>Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur</p>
                                            <span className="price">$15</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="offer-button text-center">
                                <Link href="/shop-details" className="theme-btn  small-btn">Browse Offers
                                    <i className="fa-regular fa-arrow-up-right"></i>
                                </Link>
                            </div>
                        </div>
                    </section>
    </>
  );
}
