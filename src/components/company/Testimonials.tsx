const clientReviews = [0, 1, 2];

export default function Testimonials() {
  return (
    <section className="testimonial-section fix section-padding">
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our Testimonials
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            What Our Customers Say
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="Line" />
          </div>
        </div>

        <div className="swiper testimonial-slider">
          <div className="swiper-wrapper">
            {clientReviews.map((review, index) => (
              <div
                className="swiper-slide wow fadeInUp"
                data-wow-delay={`.${index * 2 + 3}s`}
                key={review}
              >
                <div className="testimonial-box-items">
                  <div className="testimonial-bg">
                    <img src="/assets/img/home-1/testimonial-bg.png" alt="Background" />
                    <div className="vec-shape">
                      <img src="/assets/img/home-1/vec.png" alt="Vector" />
                    </div>
                  </div>

                  <div className="testimonial-content">
                    <div className="star">
                      <img src="/assets/img/home-1/star.png" alt="5 Stars" />
                    </div>
                    <p>
                      “Absolutely loved the Kacchi Biryani! The meat was so tender and the rice was perfectly cooked.
                      The authentic taste reminded me of home. Highly recommended for biryani lovers!”
                    </p>
                  </div>

                  <div className="client-info">
                    <div className="client-img">
                      <img src="/assets/img/home-1/client-1.png" alt="Client" />
                    </div>
                    <div className="content">
                      <div className="name">Rahim Ahmed</div>
                      <p>Regular Customer</p>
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