import Link from "next/link";

export default function CallToActionSection() {
  return (
    <section className="cta-section-9 section-padding fix">
      {/* <div className="top-shape">
        <img src="/assets/img/home-9/cta-overlay-1.png" alt="shape" />
      </div> */}
      {/* <div className="bottom-shape">
        <img src="/assets/img/home-9/cta-overlay-2.png" alt="shape" />
      </div> */}
      <div className="left-shape">
        <img src="/assets/img/home-9/cta-shape-1.png" alt="shape" />
      </div>
      <div className="left-shape-2">
        <img src="/assets/img/home-9/cta-shape-2.png" alt="shape" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/home-9/cta-shape-3.png" alt="shape" />
      </div>
      <div className="right-shape-2">
        <img src="/assets/img/home-9/cta-shape-4.png" alt="shape" />
      </div>
      <div className="right-shape-3 float-bob-y">
        <img src="/assets/img/home-9/cta-shape-5.png" alt="shape" />
      </div>
      <div className="right-shape-4">
        <img src="/assets/img/home-9/cta-shape-6.png" alt="shape" />
      </div>
      <div className="right-shape-5 float-bob-y">
        <img src="/assets/img/home-9/cta-shape-7.png" alt="shape" />
      </div>
      <div className="right-shape-6">
        <img src="/assets/img/home-9/cta-shape-8.png" alt="shape" />
      </div>

      <div className="container">
        <div className="cta-wrapper-9">
          {/* <div className="scan-text">
            <img src="/assets/img/home-9/scan-text.png" alt="scan text" />
          </div> */}

          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="cta-content">
                <div className="section-title mb-0 style-9">
                  <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
                    <span>Order On The Go With</span> Exclusive Offers
                  </span>
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    Download Our Mobile <br /> App <span>& Unlock Offers</span>
                  </h2>
                  <p className="mt-3 wow fadeInUp" data-wow-delay=".3s">
                    Get your favorite biryani and kebabs delivered fast. Download our mobile app today to unlock exclusive offers,
                    track your order, and enjoy personalized recommendations!
                  </p>
                </div>

                {/* Features List */}
                <div className="list-item wow fadeInUp" data-wow-delay=".5s">
                  <div className="list">
                    <div className="icon">
                      <img src="/assets/img/home-9/icon/06.svg" alt="icon" />
                    </div>
                    <span>Fast &<br />Safe Delivery</span>
                  </div>
                  <div className="list">
                    <div className="icon">
                      <img src="/assets/img/home-9/icon/06.svg" alt="icon" />
                    </div>
                    <span>Secure <br /> Payments</span>
                  </div>
                  <div className="list border-0 pe-0">
                    <div className="icon">
                      <img src="/assets/img/home-9/icon/06.svg" alt="icon" />
                    </div>
                    <span>Live Order<br />Tracking</span>
                  </div>
                </div>

                {/* Coupon Code */}
                {/* <div className="scan-box-item wow fadeInUp" data-wow-delay=".7s">
                  <div className="scan-box">
                    <div className="box">
                      <h2>25</h2>
                      <span>% <br /> OFF</span>
                    </div>
                    <div className="content">
                      <h3>ON YOUR</h3>
                      <h4>First Order</h4>
                      <ul className="tag-list">
                        <li className="style-2">USE CODE :</li>
                        <li>WELCOME25</li>
                      </ul>
                    </div>
                  </div>
                  <div className="scan-image">
                    <img src="/assets/img/home-9/scan.png" alt="QR Code" />
                  </div>
                </div> */}

                {/* App Store Links */}
                {/* <div className="app-item wow fadeInUp" data-wow-delay=".9s">
                  <Link href="/" aria-label="Google Play">
                    <img src="/assets/img/home-9/google.png" alt="Google Play" />
                  </Link>
                  <Link href="/" aria-label="App Store">
                    <img src="/assets/img/home-9/app.png" alt="App Store" />
                  </Link>
                </div> */}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="cta-image wow fadeInUp" data-wow-delay=".3s">
                <img src="/mobile-app-cutout.png" alt="Mobile App" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Text */}
      <div className="marquee">
        {[...Array(3)].map((_, groupIndex) => (
          <div className="marquee-group" key={groupIndex}>
            {[...Array(6)].map((_, textIndex) => (
              <div className="text" key={textIndex}>
                Order Online Now • Fast Delivery
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}