import Link from "next/link";
import ReservationForm from "../ReservationForm";

const features = [
  { title: "TESTY & SPICY", icon: "icon-1.svg", number: "01" },
  { title: "QUALITY FOODS", icon: "icon-2.svg", number: "02", active: true },
  { title: "ORIGINAL RECIPES", icon: "icon-3.svg", number: "03" },
  { title: "FAST DELIVERY", icon: "icon-4.svg", number: "04" },
];

export function ReservationFeatureSection() {
  return (
    <section className="feature-section fix">
      <div className="row g-0">
        {features.map(({ title, icon, number, active }, index) => (
          <div
            className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
            data-wow-delay={`.${(index + 1) * 2}s`}
            key={number}
          >
            <div className={`feature-box-items style-two${active ? " active" : ""}`}>
              <div className="icon">
                <img src={`/assets/img/home-1/${icon}`} alt="img" />
              </div>
              <div className="content">
                <h2 className="title">{title}</h2>
                <p>
                  Temperate ocean-bass sea chub unicorn treefish eulachon tidewater
                  goby.
                </p>
                <Link href="/shop-details" className="theme-btn theme-bg-2 ">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
              <span className="number">{number}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReservationBookingSection() {
  return (
    <section
      className="comboo-offer-section-two section-padding bg-cover pb-0"
      style={{ backgroundImage: "url('/assets/img/home-2/comboo-offer-bg.jpg')" }}
    >
      <div className="shape-1">
        <img src="/assets/img/home-2/shape13.png" alt="img" />
      </div>
      <div className="shape-2">
        <img src="/assets/img/home-2/shape14.png" alt="img" />
      </div>
      <div className="shape-3 d-none d-xl-block">
        <img src="/assets/img/home-2/shape15.png" alt="img" />
      </div>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="comboo-offer-content-two">
              <div className="section-title mb-0">
                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                  Special Combo Offer
                </span>
                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim text-white">
                  Have any Dinner Plan Today? Reserve Table
                </h2>
                <div className="sec-line mt-3">
                  <img src="/assets/img/home-1/sec-line.png" alt="img" />
                </div>
              </div>
              <p className="text wow fadeInUp" data-wow-delay=".3s">
                Make online reservations, read restaurant reviews from dinners,
                and earn points towards free meals. OpenTable is a real time
                online reservation.
              </p>
              <div className="info-items wow fadeInUp" data-wow-delay=".5s">
                <div className="icon">
                  <img src="/assets/img/home-2/support.png" alt="img" />
                </div>
                <div className="info-content">
                  <span>24/7 Support center</span>
                  <a href="tel:+17189044450" className="number">
                    +1 718-904-4450
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="comboo-contact-form wow fadeInUp" data-wow-delay=".3s">
              <div className="shape1">
                <img src="/assets/img/home-2/shape16.png" alt="img" />
              </div>
              <div className="shape2">
                <img src="/assets/img/home-2/shape17.png" alt="img" />
              </div>
              <div className="logo">
                <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
              </div>
              <h2 className="title">booking table</h2>
              <p className="text">
                Please fill the form below accurately to enable us serve <br /> you
                better!.. welcome!
              </p>
              <ReservationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
