import Link from "next/link";

export default function Index4WhyChooseUs() {
  return (
    <>
<section className="why-choose-us-section-4 section-padding pb-0">
                        <div className="left-shape float-bob-y">
                            <img src="/assets/img/home-4/choose-1.png" alt="img" />
                        </div>
                        <div className="right-shape float-bob-y">
                            <img src="/assets/img/home-4/choose-2.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="why-choose-us-wrapper-4">
                                <div className="row g-4 align-items-center">
                                    <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="burger-image float-bob-y">
                                            <img src="/assets/img/home-4/burger-1.png" alt="img" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="choose-us-content">
                                            <div className="section-title mb-0">
                                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Best Food Menu</span>
                                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                                  We’re Making the <br /> Best burger for You
                                                </h2>
                                                <div className="sec-line mt-3 mb-4">
                                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                                </div>
                                            </div>
                                            <p className="text wow fadeInUp" data-wow-delay=".3s">
                                               We prioritize eco-friendly practices that protect natural resources and ensure long-term agricultural productivity for generations. Every solution we offer is designed to support farmers.
                                            </p>
                                            <div className="choose-us-box">
                                                <ul className="list wow fadeInUp" data-wow-delay=".3s">
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Natural Healthy Products
                                                    </li>
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Gourmet Mushrooms
                                                    </li>
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Argo Farming
                                                    </li>
                                                </ul>
                                                <ul className="list wow fadeInUp" data-wow-delay=".5s">
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Fertilizer Distribution
                                                    </li>
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Best Quality Standards
                                                    </li>
                                                    <li>
                                                        <i className="fa-solid fa-chevrons-right"></i>
                                                        Multifunctional Farming
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="choose-button wow fadeInUp" data-wow-delay=".7s">
                                                <Link href="/contact" className="theme-btn theme-bg-2">Order Now
                                                    <i className="fa-solid fa-basket-shopping"></i>
                                                </Link>
                                                <Link href="/contact" className="theme-btn  small-btn">Reserve Table
                                                    <i className="fa-regular fa-arrow-up-right"></i>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
