import mockData from "@/data/mock-data.json";

export default function Index4Testimonials() {
  return (
    <section className="testimonal-section-4 section-padding fix">
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim">
            Guest Feedback Preview
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            What Guests Say
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
          <div className="star-item">
            <span>Illustrative mock content, not verified customer reviews.</span>
          </div>
        </div>
        <div className="swiper testimonial-slider-4">
          <div className="swiper-wrapper">
            {mockData.testimonials.map((testimonial) => (
              <div className="swiper-slide" key={testimonial.id}>
                <article className="testimonial-box-items-4">
                  <div className="icon">
                    <img src="/assets/img/home-4/icon/01.svg" alt="" />
                  </div>
                  <p>“{testimonial.quote}”</p>
                  <div className="star">
                    <span className="sample-review-label">Sample review</span>
                  </div>
                  <div className="client-info">
                    <div className="client-img sample-avatar" aria-hidden="true">
                      KB
                    </div>
                    <div className="content">
                      <div className="name">{testimonial.name}</div>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
