const testimonials = [".3s", ".5s", ".7s"];

export default function TestimonialsSection() {
  return (
    <section className="testimonial-section fix section-padding">
      <div className="shape-1 d-none d-xl-block">
        <img src="/assets/img/home-1/testi-shap1.png" alt="img" />
      </div>
      <div className="shape-2 d-none d-xl-block">
        <img src="/assets/img/home-1/testi-shap2.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our Testimonials
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our Clients Testimonials
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="swiper testimonial-slider">
          <div className="swiper-wrapper">
            {testimonials.map((delay) => (
              <div
                className="swiper-slide wow fadeInUp"
                data-wow-delay={delay}
                key={delay}
              >
                <div className="testimonial-box-items">
                  <div className="testimonial-bg">
                    <img src="/assets/img/home-1/testimonial-bg.png" alt="img" />
                    <div className="vec-shape">
                      <img src="/assets/img/home-1/vec.png" alt="img" />
                    </div>
                  </div>
                  <div className="testimonial-content">
                    <div className="star">
                      <img src="/assets/img/home-1/star.png" alt="img" />
                    </div>
                    <p>
                      “ Make a type specimen book. It has survived not only five
                      centuries, but also the leap into electronic typesetting,
                      remaining.”
                    </p>
                  </div>
                  <div className="client-info">
                    <div className="client-img">
                      <img src="/assets/img/home-1/client-1.png" alt="img" />
                    </div>
                    <div className="content">
                      <div className="name">Esther Howard</div>
                      <p>Customer</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-5">
          <div className="swiper-dots text-center">
            <div className="dots-line" />
            <div className="dots" />
            <div className="dots-line2" />
          </div>
        </div>
      </div>
    </section>
  );
}
