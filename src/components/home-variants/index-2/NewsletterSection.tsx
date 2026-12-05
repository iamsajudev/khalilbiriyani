export default function NewsletterSection() {
  return (
    <>
      <section className="cta-section-4 section-padding pb-0 bg-white">
                        <div className="shape-1 d-none d-xl-block">
                            <img src="/assets/img/home-2/footer-shape1.png" alt="img" />
                        </div>
                        <div className="shape-2 d-none d-xl-block">
                            <img src="/assets/img/home-2/footer-shape3.png" alt="img" />
                        </div>
                         <div className="shape-3 d-none d-xl-block float-bob-y">
                            <img src="/assets/img/home-2/footer-shape2.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="row g-6">
                                <div className="cta-from-content">
                                    <div className="section-title text-center mb-0">
                                        <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Our Newsletter</span>
                                        <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                         Get <span>10% off</span> Your order!
                                        </h2>
                                        <div className="sec-line mt-3 mb-4">
                                            <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                        </div>
                                        <p className="wow fadeInUp" data-wow-delay=".3s">Enter your email and receive a 10% discount on your next order!</p>
                                    </div>
                                    <div className="content wow fadeInUp" data-wow-delay=".5s">
                                        <form action="#">
                                        <input type="text" placeholder="Enter your email" />
                                            <button className="email-btn" type="submit">
                                                Subscribe
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
