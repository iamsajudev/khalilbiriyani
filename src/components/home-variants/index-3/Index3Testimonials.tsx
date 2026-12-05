import mockData from "@/data/mock-data.json";

const socialIcons: Record<string, string> = {
  Facebook: "fa-brands fa-facebook-f",
  TikTok: "fa-brands fa-tiktok",
  Instagram: "fa-brands fa-instagram",
};

export default function Index3Testimonials() {
  return (
    <section
      className="testimonial-section-3 section-padding fix bg-cover"
      style={{ backgroundImage: "url(/assets/img/home-3/testimonial-bg.png)" }}
    >
      <div className="container">
        <div className="testimonial-wrapper-3">
          <div className="row g-4 align-items-center">
            <div className="col-lg-4">
              <div className="testimonial-content">
                <div className="section-title">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Guest feedback
                  </span>
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    Your experience matters
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/home-1/sec-line.png" alt="" />
                  </div>
                </div>
                <div className="rating-box feedback-prompt">
                  <div className="review-content">
                    <h2>Guest</h2>
                    <span>stories</span>
                  </div>
                  <div className="rating-content">
                    <h3>Verified reviews</h3>
                    <span>will appear here when available.</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="testimonial-right-item testimonial-placeholder-grid">
                <article className="testimonial-card-item">
                  <div className="content-item">
                    <div className="left-content">
                      <h4>GUESTS</h4>
                    </div>
                    <div className="right-content">
                      <h5>Verified guest stories are coming soon</h5>
                      <p>
                        This space is reserved for verified customer stories.
                        We will share feedback here as it becomes available.
                      </p>
                    </div>
                  </div>
                  <div className="info-item">
                    <i className="fa-solid fa-quote-left" aria-hidden="true" />
                    <div className="content">
                      <h6>{mockData.company.name}</h6>
                      <span>Customer feedback</span>
                    </div>
                  </div>
                </article>
                <article className="testimonial-card-item">
                  <div className="content-item">
                    <div className="left-content">
                      <h4>CONNECT</h4>
                    </div>
                    <div className="right-content">
                      <h5>Share your experience</h5>
                      <p>
                        Visit the official Khalil Biryani House website for
                        current menu, ordering, and catering information.
                      </p>
                    </div>
                  </div>
                  <div className="info-item">
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                    <div className="content">
                      <h6>{mockData.company.name}</h6>
                      <span>
                        <a
                          href={mockData.company.website}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Official website
                        </a>
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
        <div className="brand-wrapper-3">
          <h3 className="brand-heading">Find Khalil Biryani House online</h3>
          <div className="social-brand-list">
            <a
              className="social-brand-link"
              href={mockData.company.website}
              target="_blank"
              rel="noreferrer"
            >
              <img src="/assets/img/logo/mainlogo.svg" alt="" />
              <span>Official website</span>
            </a>
            {mockData.company.socialLinks.map((socialLink) => (
              <a
                className="social-brand-link"
                href={socialLink.url}
                key={socialLink.name}
                target="_blank"
                rel="noreferrer"
              >
                <i
                  className={socialIcons[socialLink.name] ?? "fa-solid fa-link"}
                  aria-hidden="true"
                />
                <span>{socialLink.name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="text-center mt-4">
          <a
            href={mockData.company.menuUrl}
            target="_blank"
            rel="noreferrer"
            className="theme-btn small-btn"
          >
            View the official menu
            <i className="fa-regular fa-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
