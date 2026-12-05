import mockData from "@/data/mock-data.json";

export default function Index3Booking() {
  return (
    <section className="contact-booking-section-3 fix">
      <div className="container">
        <div
          className="contact-booking-wrapper-3 bg-cover"
          style={{
            backgroundImage: "url(/assets/img/home-3/booking-bg.jpg)",
          }}
        >
          <div className="tomato-shape">
            <img src="/assets/img/home-3/tomato-3.png" alt="" />
          </div>
          <h2>Plan catering for your next event</h2>
          <p>
            Family celebrations, office gatherings, weddings, and special
            events. Contact {mockData.company.name} to discuss catering.
          </p>
          <a
            href={mockData.company.cateringUrl}
            target="_blank"
            rel="noreferrer"
            className="theme-btn"
          >
            View catering information
            <i className="fa-regular fa-arrow-up-right" />
          </a>
          <p className="mt-4">
            Call us:{" "}
            <a href={`tel:${mockData.company.phone}`}>
              {mockData.company.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
