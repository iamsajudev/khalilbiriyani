import Link from "next/link";

export default function HighlightSection() {
  return (
    <>
      <section className="highlight-section section-padding pt-0">
                        <div className="food-shape d-none d-lg-block float-bob-y">
                            <img src="/assets/img/home-2/shape5.png" alt="img" />
                        </div>
                         <div className="food-shape2 d-none d-lg-block float-bob-y">
                            <img src="/assets/img/home-2/shape6.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="highlight-wrapper">
                                <div className="foodie-text">
                                    <img src="/assets/img/home-2/foodie-text.png" alt="img" />
                                </div>
                                <div className="ratting-box float-bob-y">
                                    <img src="/assets/img/home-2/ratting.png" alt="img" />
                                </div>
                                <div className="shape float-bob-y">
                                    <img src="/assets/img/home-2/shape4.png" alt="img" />
                                </div>
                                <div className="vec-shape float-bob-x">
                                    <img src="/assets/img/home-2/vec-2.png" alt="img" />
                                </div>
                                <div className="women-image wow fadeInUp" data-wow-delay=".3s">
                                    <img src="/assets/img/home-2/women-image.png" alt="img" />
                                    <div className="highlight-box-items">
                                        <p className="text">
                                            “ Make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining.”
                                        </p>
                                        <div className="quote-icon">
                                            <img src="/assets/img/home-2/quote-icon.png" alt="img" />
                                        </div>
                                        <div className="info-items">
                                            <div className="content">
                                                <span>G.Davidson,</span>
                                                <p>Founder</p>
                                            </div>
                                            <img src="/assets/img/home-2/sign.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                                <div className="title-text">
                                    yummy & delicious
                                </div>
                            </div>
                            <div className="row g-4 align-items-center">
                                <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="delivery-box-two">
                                        <div className="icon">
                                            <img src="/assets/img/home-2/icon-5.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h2 className="title">ORIGINAL RECIPES</h2>
                                            <p>
                                                Make online reservations, read restaurant reviews from dinners, and earn points towards free meals.
                                            </p>
                                            <Link href="/about" className="link-btn">
                                                Read More <i className="fa-light fa-arrow-up-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="award-box-items">
                                        <h2 className="title">
                                            Top on The New <br /> York City
                                        </h2>
                                        <p className="award-text">
                                            AWARD BY FOODKING
                                        </p>
                                        <p className="text">
                                            Received a prestigious award in <b>2023.</b>
                                        </p>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                    <div className="delivery-box-two">
                                        <div className="icon">
                                            <img src="/assets/img/home-2/icon-6.png" alt="img" />
                                        </div>
                                        <div className="content">
                                            <h2 className="title">FAST DELIVERY</h2>
                                            <p>
                                                Make online reservations, read restaurant reviews from dinners, and earn points towards free meals.
                                            </p>
                                            <Link href="/about" className="link-btn">
                                                Read More <i className="fa-light fa-arrow-up-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
