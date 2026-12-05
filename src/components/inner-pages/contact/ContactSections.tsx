import ContactForm from "../ContactForm";

const locations = [
  { country: "South Africa", image: "contact-flag-1.png" },
  { country: "USA", image: "contact-flag-2.png" },
  { country: "German", image: "contact-flag-3.png" },
];

export function ContactLocationsSection() {
  return (
    <section className="contact-flag-section-in section-padding fix">
      <div className="container">
        <div className="row g-4">
          {locations.map(({ country, image }, index) => (
            <div
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={`.${3 + index * 2}s`}
              key={country}
            >
              <div className="contact-flag-box-in text-center">
                <div className="icon">
                  <img src={`/assets/img/inner/${image}`} alt="" />
                </div>
                <h2 className="title">{country}</h2>
                <div className="content-item">
                  <h3 className="title-2">Find Us:</h3>
                  <p>
                    575 Main Street, D-block, 2nd <br /> floor, South Africa
                  </p>
                </div>
                <div className="content-item style-2">
                  <h3 className="title-2">Mail Us:</h3>
                  <p>
                    <a href="mailto:support@foddies.org">support@foddies.org</a>
                  </p>
                </div>
                <div className="content-item style-2">
                  <h3 className="title-2">Call Us:</h3>
                  <p>
                    <a href="tel:+435635333423">+43 563 5333 423</a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactMapFormSection() {
  return (
    <section className="contact-map-section-in section-padding fix pt-0">
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-6 col-lg-6">
            <div className="google-map-items">
              <iframe
                title="KhalilBiriyani location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6678.7619084840835!2d144.9618311901502!3d-37.81450084255415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b4758afc1d%3A0x3119cc820fdfc62e!2sEnvato!5e0!3m2!1sen!2sbd!4v1641984054261!5m2!1sen!2sbd"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-xl-6 col-lg-6">
            <div className="contact-right-content-in">
              <div className="contact-box">
                <div className="section-title mb-0">
                  <span className="sub-title text-white tz-sub-tilte tz-sub-anim tx-subTitle">
                    Our Contact
                  </span>
                  <h2 className="tx-title text-white sec_title tz-itm-title tz-itm-anim">
                    Contac With Us
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/inner/white-sec-line.png" alt="img" />
                  </div>
                  <p className="text-white">
                    Getting started is easy! Simply reach out to us through our
                    contact form or give us a call, and we’ll schedule.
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
