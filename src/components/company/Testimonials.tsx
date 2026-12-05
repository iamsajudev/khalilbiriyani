const clientReviews = [0, 1, 2];
const featuredReviews = [0, 1];
const brandLogos = ["b-1.png", "b-2.png", "b-3.png", "b-4.png", "b-5.png", "b-6.png"];

function ClientTestimonial() {
  return (
    <div className="testimonial-box-items">
      <div className="testimonial-bg">
        <img src="/assets/img/home-1/testimonial-bg.png" alt="img" />
        <div className="vec-shape">
          <img src="/assets/img/home-1/vec.png" alt="img" />
        </div>
      </div>
      <div className="testimonial-content">
        <div className="star"><img src="/assets/img/home-1/star.png" alt="img" /></div>
        <p>
          “ Make a type specimen book. It has survived not only five centuries,
          but also the leap into electronic typesetting, remaining.”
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
  );
}

function FeaturedTestimonial() {
  return (
    <div className="testimonial-card-item testi-bg">
      <div className="icon"><img src="/assets/img/home-3/icon/07.svg" alt="img" /></div>
      <div className="content-item">
        <div className="left-content">
          <h4>RATED 4.9/5</h4>
          <img src="/assets/img/home-3/google.png" alt="img" />
        </div>
        <div className="right-content">
          <h5>“Best In Town”</h5>
          <p>
            On the other hand denounce righteous indignation and dislike men who
            beguile and demoralize charms pleasure the moment.
          </p>
        </div>
      </div>
      <div className="info-item">
        <img src="/assets/img/home-3/icon/06.svg" alt="img" />
        <img src="/assets/img/home-3/client-1.png" alt="img" />
        <div className="content">
          <h6>Somilla D. Silva</h6>
          <span>Green Garden Owner</span>
        </div>
      </div>
    </div>
  );
}

function ReviewSummary() {
  return (
    <div className="rating-box wow fadeInUp" data-wow-delay=".3s">
      <div className="review-content">
        <h2>4.6</h2>
        <span>3223+ Reviews</span>
      </div>
      <div className="rating-content">
        <h3>Average Rating</h3>
        <div className="rating-image">
          {Array.from({ length: 5 }, (_, index) => (
            <img src="/assets/img/home-3/star.png" alt="img" key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <>
      <section className="testimonial-section fix section-padding">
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
              {clientReviews.map((review, index) => (
                <div
                  className="swiper-slide wow fadeInUp"
                  data-wow-delay={`.${index * 2 + 3}s`}
                  key={review}
                >
                  <ClientTestimonial />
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

      <section
        className="testimonial-section-3 section-padding fix bg-cover"
        style={{ backgroundImage: "url('/assets/img/home-2/testimonial-bg-2.jpg')" }}
      >
        <div className="left-shape float-bob-y">
          <img src="/assets/img/home-3/burger.png" alt="img" />
        </div>
        <div className="right-shape float-bob-y">
          <img src="/assets/img/home-3/pizza.png" alt="img" />
        </div>
        <div className="container">
          <div className="testimonial-wrapper-3">
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="testimonial-content">
                  <div className="section-title">
                    <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                      Our Testimonials
                    </span>
                    <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                      Our Clients <br /> Testimonials
                    </h2>
                    <div className="sec-line mt-3 mb-4">
                      <img src="/assets/img/home-1/sec-line.png" alt="img" />
                    </div>
                  </div>
                  <ReviewSummary />
                </div>
              </div>
              <div className="col-lg-8">
                <div className="testimonial-right-item">
                  <div className="swiper testimonial-slider-3">
                    <div className="swiper-wrapper">
                      {featuredReviews.map((review) => (
                        <div className="swiper-slide" key={review}>
                          <FeaturedTestimonial />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="arrow-button">
                    <button className="array-prev arrow-hover-bg" type="button" aria-label="Previous testimonial">
                      <i className="fa-solid fa-arrow-left-long" />
                    </button>
                    <button className="array-next arrow-hover-bg" type="button" aria-label="Next testimonial">
                      <i className="fa-solid fa-arrow-right-long" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="brand-wrapper-3">
            <div className="swiper brand-slider-5">
              <div className="swiper-wrapper">
                {brandLogos.map((logo) => (
                  <div className="swiper-slide" key={logo}>
                    <div className="brand-image text-center">
                      <img src={`/assets/img/home-3/${logo}`} alt="img" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-section-two fix section-padding">
        <div className="container">
          <div
            className="testimonial-wrapper-two bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-2/testimonial-bg.jpg')" }}
          >
            <div className="testi-shape"><img src="/assets/img/home-2/testi-shape1.png" alt="img" /></div>
            <div className="testi-shape-2"><img src="/assets/img/home-2/testi-shape2.png" alt="img" /></div>
            <div className="testi-shape-3"><img src="/assets/img/home-2/testi-shape3.png" alt="img" /></div>
            <div className="testi-shape-4"><img src="/assets/img/home-2/testi-shape4.png" alt="img" /></div>
            <div className="testi-shape-5"><img src="/assets/img/home-2/testi-shape5.png" alt="img" /></div>
            <div className="swiper testimonial-slider-2">
              <div className="swiper-wrapper">
                {featuredReviews.map((review) => (
                  <div className="swiper-slide" key={review}>
                    <div className="testimonial-items-two">
                      <div className="star"><img src="/assets/img/home-2/star.png" alt="img" /></div>
                      <h2 className="title">
                        “I just wanted to thank you for the work that has been
                        carried out. We are all delighted! Your lads are a
                        credit to any company”.
                      </h2>
                      <div className="testi-info">
                        <div className="image">
                          <img src="/assets/img/home-2/client-1.png" alt="img" />
                        </div>
                        <div className="content">
                          <span>William John</span>
                          <p>Customer</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="array-button">
              <button className="array-prevs" type="button" aria-label="Previous testimonial">
                <img src="/assets/img/home-2/arrow-left.png" alt="img" />
              </button>
              <button className="array-nexts" type="button" aria-label="Next testimonial">
                <img src="/assets/img/home-2/arrow-right.png" alt="img" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
