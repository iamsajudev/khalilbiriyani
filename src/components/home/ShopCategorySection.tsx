import Link from "next/link";

const categories = [
  { title: "Double Cheese Pizza", image: "shop-category-1.png", style: "style-2", delay: undefined },
  { title: "Crispy Chicken Burger", image: "shop-category-2.png", style: "style-3", delay: ".2s" },
  { title: "Pepperoni Burger", image: "shop-category-3.png", delay: ".4s" },
  { title: "Classic Beef Pizza", image: "shop-category-4.png", delay: ".6s" },
  { title: "BBQ Chicken Wings", image: "shop-category-5.png", style: "style-3", delay: ".8s" },
  { title: "Crispy Classic Onion ", image: "shop-category-6.png", style: "style-2", delay: ".9s" },
];

const categoryShape =
  "M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z";

export default function ShopCategorySection() {
  return (
    <section className="shop-category-section fix section-padding">
      <div className="pizza-shape bz-gsap-animate-circle d-none d-xl-block">
        <img src="/assets/img/home-1/pizza-shape.png" alt="img" />
      </div>
      <div className="rev-shape float-bob-y d-none d-xl-block">
        <img src="/assets/img/home-1/rev-shape.png" alt="img" />
      </div>
      <div className="shape1 float-bob-y d-none d-xl-block">
        <img src="/assets/img/home-1/shape-2.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Food Category
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our&nbsp;Delicious&nbsp;Fast&nbsp;Foods
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
          <p>
            Get your orders delivered quickly with reliable shipping partners and real-time <br />
            order tracking. Easy and transparent returns with clear policies.
          </p>
        </div>
      </div>
      <div className="swiper shop-category-slider">
        <div className="swiper-wrapper">
          {categories.map(({ title, image, style, delay }) => (
            <div
              className="swiper-slide wow fadeInUp"
              data-wow-delay={delay}
              key={image}
            >
              <div className={`shop-category-items${style ? ` ${style}` : ""}`}>
                <div className="line-shape">
                  <img src="/assets/img/home-1/line-shape.png" alt="img" />
                </div>
                <div className="shape-img">
                  <img src="/assets/img/home-1/shape-1.png" alt="img" />
                </div>
                <div className="shape">
                  <svg
                    width="292"
                    height="162"
                    viewBox="0 0 292 162"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d={categoryShape} fill="#F4F1EA" />
                  </svg>
                </div>
                <div className="thumb">
                  <img src={`/assets/img/home-1/${image}`} alt="img" />
                </div>
                <div className="content">
                  <div className="star">
                    <i className="fa-etch fa-solid fa-star" />
                    <i className="fa-etch fa-solid fa-star" />
                    <i className="fa-etch fa-solid fa-star" />
                    <i className="fa-etch fa-solid fa-star" />
                    <i className="fa-light fa-star" />
                  </div>
                  <h3 className="title">
                    <Link href="/shop-details">{title}</Link>
                  </h3>
                  <p>Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.</p>
                  <div className="pricing-item">
                    <span className="price">$19</span>
                    <Link href="/shop-details" className="theme-btn small-btn">
                      Order Now <i className="fa-solid fa-basket-shopping" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="swiper-dot style-2 text-center mt-2">
          <div className="dot2" />
        </div>
      </div>
    </section>
  );
}
