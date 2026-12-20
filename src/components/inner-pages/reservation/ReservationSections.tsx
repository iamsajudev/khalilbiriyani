import mockData from "@/data/mock-data.json";
import Link from "next/link";

const features = [
  "Traditional Bangladeshi recipes",
  "Aromatic spices",
  "Quality ingredients",
  "Warm hospitality",
];

export function ReservationFeatureSection() {
  return (
    <section className="feature-section fix">
      <div className="row g-0">
        {features.map((feature, index) => (
          <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6" key={feature}>
            <div className={`feature-box-items style-two${index === 1 ? " active" : ""}`}>
              <div className="content">
                <h2 className="title">{feature}</h2>
                <p>{mockData.company.name} brings traditional flavors to the table.</p>
              </div>
              <span className="number">{String(index + 1).padStart(2, "0")}</span>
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
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="comboo-offer-content-two">
              <div className="section-title mb-0">
                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                  Catering inquiries
                </span>
                <h2 className="tx-title sec_title tz-itm-title tz-itm-anim text-white">
                  Bring Khalil&apos;s flavors to your next gathering
                </h2>
                <div className="sec-line mt-3">
                  <img src="/assets/img/home-1/sec-line.png" alt="" />
                </div>
              </div>
              <p className="text">
                Ask the restaurant about catering for family celebrations,
                office gatherings, weddings, and special events.
              </p>
              <Link
                href={`tel:${mockData.company.phone}`}
                className="number"
              >
                {mockData.company.phoneDisplay}
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="comboo-contact-form">
              <div className="logo">
                <img
                  src="/assets/img/logo/mainlogo.svg"
                  alt={mockData.company.name}
                />
              </div>
              <h2 className="title">Catering</h2>
              <p className="text">
                For current availability and event details, contact the
                restaurant directly.
              </p>
              <Link
                href={mockData.company.cateringUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn"
              >
                View official catering information
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
