import Link from "next/link";

export default function DiscountBannerSection() {
  return (
    <section
      className="discount-banner-section fix bg-cover"
      style={{ backgroundImage: "url('/assets/img/home-1/discount-banner.jpg')" }}
    >
      <div className="flower-shape">
        <img src="/assets/img/home-1/flower-shape.png" alt="img" />
      </div>
      <div className="top-shape">
        <img src="/assets/img/home-1/top-shape.png" alt="img" />
      </div>
      <div className="flower-shape-2 float-bob-x">
        <img src="/assets/img/home-1/flower-2.png" alt="img" />
      </div>
      <div className="pizza-shape-2 float-bob-x">
        <img src="/assets/img/home-1/pizza-shape-2.png" alt="img" />
      </div>
      <div className="tomato-shape float-bob-y">
        <img src="/assets/img/home-1/tomato-shape.png" alt="img" />
      </div>
      <div className="row g-4 align-items-center">
        <div className="col-xl-6">
          <div className="pizza-image">
            <img src="/assets/img/home-1/pizza-image.png" alt="img" />
            <div className="circle-box float-bob-y">
              <img src="/assets/img/home-1/circle-box.png" alt="img" />
              <span className="title">
                50% <br className="d-block" />
                Off
              </span>
            </div>
          </div>
        </div>
        <div className="col-xl-6">
          <div className="discount-banner-content text-center">
            <div className="section-title mb-0">
              <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                50% off All premium pizzas
              </span>
              <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                HAPPY SUNDAY
              </h2>
            </div>
            <p className="text">
              Secret family recipes are the stuff of legends and <br /> Stack
              burger blend is no exception.
            </p>
            <Link href="/shop-details" className="theme-btn small-btn">
              Order Now <i className="fa-solid fa-basket-shopping" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
