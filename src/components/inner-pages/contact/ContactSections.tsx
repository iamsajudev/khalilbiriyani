import ContactForm from "../ContactForm";
import mockData from "@/data/mock-data.json";

export function ContactLocationsSection() {
  return (
    <section className="contact-flag-section-in section-padding fix">
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-4 col-lg-6 col-md-6">
              <div className="contact-flag-box-in text-center">
                <div className="icon">
                  <i className="fa-solid fa-phone" />
                </div>
                <h2 className="title">Call the restaurant</h2>
                <div className="content-item">
                  <h3 className="title-2">Phone</h3>
                  <p>
                    <a href={`tel:${mockData.company.phone}`}>
                      {mockData.company.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="contact-flag-box-in text-center">
              <div className="icon">
                <i className="fa-solid fa-bowl-food" />
              </div>
              <h2 className="title">Order online</h2>
              <div className="content-item">
                <h3 className="title-2">Official ordering</h3>
                <p>
                  <a
                    href={mockData.company.orderUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit Khalil Biryani House
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="contact-flag-box-in text-center">
              <div className="icon">
                <i className="fa-solid fa-users" />
              </div>
              <h2 className="title">Catering</h2>
              <div className="content-item">
                <h3 className="title-2">Ask about your event</h3>
                <p>
                  <a
                    href={mockData.company.cateringUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View catering information
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactMapFormSection() {
  return (
    <section className="contact-map-section-in section-padding fix pt-0">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-xl-6 col-lg-6">
            <div className="contact-right-content-in h-100">
              <div className="contact-box">
                <div className="section-title mb-0">
                  <span className="sub-title text-white tz-sub-tilte tz-sub-anim tx-subTitle">
                    {mockData.company.name}
                  </span>
                  <h2 className="tx-title text-white sec_title tz-itm-title tz-itm-anim">
                    Get in touch
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/inner/white-sec-line.png" alt="" />
                  </div>
                  <p className="text-white">{mockData.company.description}</p>
                  <p className="text-white">
                    Contact the restaurant directly for current hours,
                    availability, and catering questions.
                  </p>
                  <p>
                    <a
                      href={`tel:${mockData.company.phone}`}
                      className="text-white"
                    >
                      {mockData.company.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 col-lg-6">
            <div className="contact-right-content-in">
              <div className="contact-box">
                <div className="section-title mb-0">
                  <span className="sub-title text-white tz-sub-tilte tz-sub-anim tx-subTitle">
                    Send a message
                  </span>
                  <h2 className="tx-title text-white sec_title tz-itm-title tz-itm-anim">
                    Contact us
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/inner/white-sec-line.png" alt="" />
                  </div>
                  <p className="text-white">
                    This form is a local demo and does not send email or
                    contact the restaurant.
                  </p>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
