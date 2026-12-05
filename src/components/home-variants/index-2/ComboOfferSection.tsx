export default function ComboOfferSection() {
  return (
    <>
      <section className="comboo-offer-section-two section-padding bg-cover pb-0" style={{ "backgroundImage": "url('/assets/img/home-2/comboo-offer-bg.jpg')" }}>
                        <div className="shape-1">
                            <img src="/assets/img/home-2/shape13.png" alt="img" />
                        </div>
                        <div className="shape-2">
                            <img src="/assets/img/home-2/shape14.png" alt="img" />
                        </div>
                        <div className="shape-3 d-none d-xl-block">
                            <img src="/assets/img/home-2/shape15.png" alt="img" />
                        </div>
                        <div className="top-shape d-none d-xl-block">
                            <img src="/assets/img/home-1/top-shape.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="row g-4">
                                <div className="col-lg-6">
                                    <div className="comboo-offer-content-two">
                                        <div className="section-title mb-0">
                                            <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Special Combo Offer</span>
                                            <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim text-white">
                                                Have any Dinner Plan Today? Reserve Table
                                            </h2>
                                            <div className="sec-line mt-3">
                                                <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                            </div>
                                        </div>
                                        <p className="text wow fadeInUp" data-wow-delay=".3s">
                                            Make online reservations, read restaurant reviews from dinners, and earn points towards free meals. OpenTable is a real time online reservation.
                                        </p>
                                        <div className="info-items wow fadeInUp" data-wow-delay=".5s">
                                            <div className="icon">
                                                <img src="/assets/img/home-2/support.png" alt="img" />
                                            </div>
                                            <div className="info-content">
                                                <span>24/7 Support center</span>
                                                <a href="tel:+17189044450" className="number">+1 718-904-4450</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="comboo-contact-form wow fadeInUp" data-wow-delay=".3s">
                                        <div className="shape1">
                                            <img src="/assets/img/home-2/shape16.png" alt="img" />
                                        </div>
                                        <div className="shape2">
                                            <img src="/assets/img/home-2/shape17.png" alt="img" />
                                        </div>
                                        <div className="logo">
                                            <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                                        </div>
                                        <h2 className="title">
                                            booking table
                                        </h2>
                                        <p className="text">
                                            Please fill the form below accurately to enable us serve <br />  you better!.. welcome!
                                        </p>
                                        <form action="#">
                                            <div className="row g-4">
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-clt">
                                                        <input type="text" placeholder="Full name *" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-clt">
                                                        <input type="text" placeholder="Your email" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-clt">
                                                        <div className="form">
                                                            <select className="single-select w-100">
                                                                <option>01 People</option>
                                                                <option>02 People</option>
                                                                <option>03 People</option>
                                                                <option>04 People</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                                 <div className="col-lg-6 col-md-6">
                                                    <div className="form-clt">
                                                       <input type="date" className="form-control" />
                                                    </div>
                                                </div>
                                                <div className="col-lg-12">
                                                    <div className="form-clt">
                                                        <div className="form">
                                                            <select className="single-select w-100">
                                                                <option>Select Time</option>
                                                                <option>Select Time</option>
                                                                <option>Select Time</option>
                                                                <option>Select Time</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-12">
                                                    <div className="form-clt">
                                                       <button type="submit" className="theme-btn small-btn">Reserve Table <i className="fa-light fa-arrow-up-right"></i></button>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
