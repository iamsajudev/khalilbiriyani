import Link from "next/link";

export default function DeliveryFeaturesSection() {
  return (
    <section className={"feature-delevary-section pt-5 pb-5 fix bg-white"}>
      <div className={"container"}>
        <div className={"row g-4"}>
          <div className={"col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".2s"}>
            <div className={"feature-delevary-items"}>
              <img src={"/assets/img/home-9/icon/13.svg"} alt={"img"} />
              <div className={"content"}>
                <h2>
                  {"Free Shipping"}
                </h2>
                <p>
                  {"Get your orders delivered quickly through trusted logistics partners."}
                </p>
                <Link href={"/shop-details"} className={"link-btn"}>
                  <span className={"text"}>
                    <span className={"text-default"}>
                      {"Explore Now  "}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                    {" "}
                    <span className={"text-hover"}>
                      {"Explore Now  "}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".4s"}>
            <div className={"feature-delevary-items"}>
              <img src={"/assets/img/home-9/icon/14.svg"} alt={"img"} />
              <div className={"content"}>
                <h2>
                  {"Free Returns"}
                </h2>
                <p>
                  {"Enjoy a hassle-free return process within 30 days for eligible products."}
                </p>
                <Link href={"/privacy-policy"} className={"link-btn"}>
                  <span className={"text"}>
                    <span className={"text-default"}>
                      {"Return Policy "}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                    {" "}
                    <span className={"text-hover"}>
                      {"Return Policy  "}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".6s"}>
            <div className={"feature-delevary-items"}>
              <img src={"/assets/img/home-9/icon/15.svg"} alt={"img"} />
              <div className={"content"}>
                <h2>
                  {"Order Tracking"}
                </h2>
                <p>
                  {"Track your shipment status anytime & stay updated from dispatch to delivery."}
                </p>
                <Link href={"/order-tracking"} className={"link-btn"}>
                  <span className={"text"}>
                    <span className={"text-default"}>
                      {"Track Your Order"}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                    {" "}
                    <span className={"text-hover"}>
                      {"Track Your Order  "}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-3 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".8s"}>
            <div className={"feature-delevary-items"}>
              <img src={"/assets/img/home-9/icon/16.svg"} alt={"img"} />
              <div className={"content"}>
                <h2>
                  {"Secure Payment"}
                </h2>
                <p>
                  {"All transactions are protected with advanced encryption."}
                </p>
                <Link href={"/privacy-policy"} className={"link-btn"}>
                  <span className={"text"}>
                    <span className={"text-default"}>
                      {"More About Payment"}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                    {" "}
                    <span className={"text-hover"}>
                      {"More About Payment"}
                      <i className={"fa-regular fa-arrow-right"} />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
