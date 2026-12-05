import mockData from "@/data/mock-data.json";

export default function Index3BestDelivery() {
  return (
    <section className="best-delivery-section-3 fix section-padding">
      <div className="container">
        <div className="best-delivery-wrapper-3">
          <div className="chili float-bob-y">
            <img src="/assets/img/home-3/chili-3.png" alt="" />
          </div>
          <div className="frame-shape float-bob-y">
            <img src="/assets/img/home-3/frame.png" alt="" />
          </div>
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="best-delivery-content">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Order online
                  </span>
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    Enjoy your favorite dishes at home
                  </h2>
                  <div className="sec-line mt-3">
                    <img src="/assets/img/home-1/sec-line.png" alt="" />
                  </div>
                </div>
                <p className="text">
                  Visit the official ordering page to see current ordering
                  options and available delivery partners.
                </p>
                <a
                  href={mockData.company.orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-btn small-btn"
                >
                  Order from the official site
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="delevary-bike float-bob-x">
                <img src="/assets/img/home-3/bike.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
