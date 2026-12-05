import Link from "next/link";

export default function HeroSection() {
  return (
    <>
      <section className="hero-section-2 hero-2 image-moving">
                        <div className="hero-shape1 float-bob-y">
                            <img src="/assets/img/home-2/hero-shape1.png" alt="img" />
                        </div>
                        <div className="hero-shape2 float-bob-y">
                            <img src="/assets/img/home-2/hero-shape2.png" alt="img" />
                        </div>
                        <div className="hero-shape3 float-bob-x">
                            <img src="/assets/img/home-2/hero-shape3.png" alt="img" />
                        </div>
                        <div className="hero-shape4 float-bob-x">
                            <img src="/assets/img/home-2/hero-shape8.png" alt="img" />
                        </div>
                        <div className="hero-shape5 float-bob-y">
                            <img src="/assets/img/home-2/hero-shape9.png" alt="img" />
                        </div>
                        <div className="hero-shape6 float-bob-x">
                            <img src="/assets/img/home-2/hero-shape6.png" alt="img" />
                        </div>
                         <div className="hero-shape7 float-bob-y">
                            <img src="/assets/img/home-2/hero-shape7.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="hero-content">
                                <div className="s-1 float-bob-x">
                                    <img src="/assets/img/home-2/hero-shape4.png" alt="img" />
                                </div>
                                 <div className="s-2 float-bob-y">
                                    <img src="/assets/img/home-2/hero-shape5.png" alt="img" />
                                </div>
                                <span className="hero-sub">Medium 3-topping* Pizza</span>
                                <h1 className="split-title">
                                    DELICIOUS PIZZA
                                </h1>
                                <p>HAM, GREEN PEPPERS, PINEAPPLE, SMOKED BACON </p>
                                <Link href="/shop-details" className="theme-btn small-btn">Order Now <i className="fa-solid fa-basket-shopping"></i></Link>
                            </div>
                            <div className="hero-image">
                                <img src="/assets/img/home-2/hero-image.png" alt="img" className="tilt_scale" />
                                <div className="text-shape">
                                    <img src="/assets/img/home-2/hero-text.png" alt="img" />
                                </div>
                                <div className="discount-box">
                                <img src="/assets/img/home-4/circle.png" alt="img" />
                                    <div className="cont">
                                        <p>ONLY</p>
                                        <span>$19</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
