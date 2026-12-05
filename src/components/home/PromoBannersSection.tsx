import Link from "next/link";

export default function PromoBannersSection() {
  return (
    <div className="discount-food-section-one fix">
      <div className="row g-4">
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
          <div
            className="discount-food-banner-5 bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/food-banner-5.jpg')" }}
          >
            <div className="line-1">
              <img src="/assets/img/home-1/line-3.png" alt="img" />
            </div>
            <div className="text-img">
              <img src="/assets/img/home-1/text.png" alt="img" />
            </div>
            <div className="info-items">
              <p>24/7 Support center</p>
              <a href="tel:+1718-9044450" className="number">
                +1 718-904-4450
              </a>
            </div>
            <div className="burger-image">
              <img src="/assets/img/home-1/burger3.png" alt="img" />
            </div>
          </div>
        </div>
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
          <div
            className="discount-food-banner-6 bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/food-banner-6.jpg')" }}
          >
            <div className="line1">
              <img src="/assets/img/home-1/line-4.png" alt="img" />
            </div>
            <div className="tomato-shape">
              <img src="/assets/img/home-1/tomato-shape-2.png" alt="img" />
            </div>
            <div className="content">
              <span className="menu-text">Special Menu</span>
              <h2>Special Offer</h2>
              <p>
                The mouth-watering aroma of <br /> sizzling burgers now fills
              </p>
              <Link href="/shop-details" className="theme-btn small-btn">
                Order Now <i className="fa-solid fa-basket-shopping" />
              </Link>
            </div>
            <div className="fry-image">
              <img src="/assets/img/home-1/fry.png" alt="img" />
              <div className="discount-box">
                <img src="/assets/img/home-1/discount-box.png" alt="img" />
                <div className="cont">
                  <p>ONLY</p>
                  <span>$19</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
          <div
            className="discount-food-banner-5 style-2 bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/food-banner-7.jpg')" }}
          >
            <div className="line-1">
              <img src="/assets/img/home-1/line-3.png" alt="img" />
            </div>
            <div className="content-2">
              <span className="sub-text">Today’s</span>
              <h2>
                Special <br />
                <span> Food Menu</span>
              </h2>
              <p>This Weekend Only</p>
            </div>
            <Link href="/shop-details" className="theme-btn small-btn">
              Order Now <i className="fa-solid fa-basket-shopping" />
            </Link>
            <div className="food-img">
              <img src="/assets/img/home-1/food.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
