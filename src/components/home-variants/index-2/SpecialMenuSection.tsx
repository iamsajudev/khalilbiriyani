import Link from "next/link";

export default function SpecialMenuSection() {
  return (
    <>
      <section className="special-menu-banner-two fix section-padding image-moving">
                         <div className="shape d-none d-xxl-block float-bob-y">
                            <img src="/assets/img/home-2/shape9.png" alt="img" />
                        </div>
                         <div className="shape-2 d-none d-xxl-block float-bob-y">
                            <img src="/assets/img/home-2/shape10.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="special-menu-banner-wrapper-two bg-cover" style={{ "backgroundImage": "url('/assets/img/home-2/offer-bg.jpg')" }}>
                                <div className="content">
                                    <span className="sub-text">Special Menu</span>
                                    <h2 className="split-title">
                                        Special Offer
                                    </h2>
                                    <p>The mouth-watering aroma of sizzling burgers now fills</p>
                                </div>
                                <div className="pizza-image">
                                    <img src="/assets/img/home-2/pizza-image.png" alt="img" className="tilt_scale" />
                                </div>
                                <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                                <div className="vec-shape float-bob-x">
                                    <img src="/assets/img/home-2/vec.png" alt="img" />
                                </div>
                                <div className="shape-3">
                                    <img src="/assets/img/home-2/shape3.png" alt="img" />
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
