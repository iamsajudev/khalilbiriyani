import Link from "next/link";

export default function BestDeliverySection() {
  return (
    <section className="best-delivery-section fix section-padding">
      <div className="container">
        <div className="best-delivery-wrapper">
          <div className="row g-4">
            <div className="col-xl-4 col-lg-6 cols-item-1">
              <div className="content">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Best Delivery
                  </span>
                  <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                    Choose what you want, select a pick up time
                  </h2>
                  <div className="sec-line mt-3">
                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                  </div>
                </div>
                <p className="text wow fadeInUp" data-wow-delay=".3s">
                  As well known and we are very busy all days advice you. advice you
                  to call us of before arriving, so we can guarantee your seat.
                </p>
              </div>
            </div>
            <div className="col-xl-5 cols-item-3">
              <div className="delivery-items text-center">
                <div className="delivery-image float-bob-x">
                  <img src="/assets/img/home-1/delivery-image.png" alt="img" />
                </div>
                <Link href="/shop-details" className="theme-btn small-btn">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 cols-item-2">
              <div className="content-2">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Earn The Points
                  </span>
                  <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                    Earn points every time you order online
                  </h2>
                  <div className="sec-line mt-3">
                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                  </div>
                </div>
                <div className="info-items wow fadeInUp" data-wow-delay=".5s">
                  <p>We have global customer of agriculturel products</p>
                  <div className="info-img">
                    <img src="/assets/img/home-1/info.png" alt="img" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
