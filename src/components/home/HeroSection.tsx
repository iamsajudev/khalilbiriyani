import Link from "next/link";

const slides = [
  { title: "Yummy Food And", image: "hero-image-3.png" },
  { title: "Tasty Food &", image: "hero-image.png" },
  { title: "Hot Food &", image: "hero-image-2.png" },
];

export default function HeroSection() {
  return (
    <section
      className="hero-section fix hero-1 bg-cover"
      style={{ backgroundImage: "url('/assets/img/home-1/hero-bg.jpg')" }}
    >
      <div className="shape-1 float-bob-y">
        <img src="/assets/img/home-1/hero-shape1.png" alt="img" />
      </div>
      <div className="shape-2 float-bob-x">
        <img src="/assets/img/home-1/hero-shape2.png" alt="img" />
      </div>
      <div className="shape-3 float-bob-x">
        <img src="/assets/img/home-1/hero-shape-3.png" alt="img" />
      </div>
      <div className="shape-4 float-bob-x">
        <img src="/assets/img/home-1/hero-shape-4.png" alt="img" />
      </div>
      <div className="shape-5 float-bob-y">
        <img src="/assets/img/home-1/discount.png" alt="img" />
      </div>
      <div className="swiper hero-slider">
        <div className="swiper-wrapper">
          {slides.map(({ title, image }) => (
            <div className="swiper-slide" key={image}>
              <div className="hero-slider-items">
                <div className="container">
                  <div className="row g-4 align-items-center">
                    <div className="col-lg-6">
                      <div className="hero-content">
                        <span className="hero-sub">Medium 3-topping* Pizza</span>
                        <h1 className="hero-title tz-split-1 hero_title">
                          {title} <span>Pizza</span>
                        </h1>
                        <p>HAM, GREEN PEPPERS, PINEAPPLE, SMOKED BACON </p>
                        <div className="hero-btn">
                          <Link href="/shop-details" className="theme-btn">
                            Order Now <i className="fa-solid fa-basket-shopping" />
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="hero-image">
                        <img src={`/assets/img/home-1/${image}`} alt="img" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="swiper-dot">
        <div className="dot" />
      </div>
    </section>
  );
}
