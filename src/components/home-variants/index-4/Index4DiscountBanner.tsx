import Link from "next/link";

export default function Index4DiscountBanner() {
  return (
    <>
<section className="discount-banner-section-4 fix hero-ptb image-distortion p-relative z-index-1" data-background="/assets/img/home-4/banner-bg.jpg" style={{ backgroundImage: "url('/assets/img/home-4/banner-bg.jpg')" }}>
                        <div className="bottom-shape">
                            <img src="/assets/img/home-4/banner.png" alt="img" />
                        </div>
                        <div className="tomato-shape float-bob-x">
                            <img src="/assets/img/home-4/tomato-2.png" alt="img" />
                        </div>
                        <div className="offer float-bob-y">
                            <img src="/assets/img/home-4/offer.png" alt="img" />
                        </div>
                        <div className="left-shape float-bob-y">
                            <img src="/assets/img/home-4/rice.png" alt="img" />
                        </div>
                        <div className="pizza-shape">
                            <img src="/assets/img/home-4/pizza-5.png" alt="" />
                        </div>
                        <div className="container">
                            <div className="row g-4 align-items-end">
                            <div className="col-lg-6">
                                <div className="discount-banner-content-4">
                                    <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">Delicious</h2>
                                    <p>
                                        Our culinary sanctuary, where every dish tells a story every bite is an adventure.
                                    </p>
                                    <div className="red-image">
                                        <img src="/assets/img/home-4/red-shape.png" alt="img" />
                                        <span>50% Discount Offer</span>
                                    </div>
                                    <Link href="/shop" className="theme-btn  small-btn">Browse Offers
                                        <i className="fa-regular fa-arrow-up-right"></i>
                                    </Link>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="right-content">
                                    <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">Pizza</h2>
                                </div>
                            </div>
                        </div>
                        </div>
                    </section>
    </>
  );
}
