import Link from "next/link";

export default function GallerySection() {
  return (
    <>
      <section className="team-section-two fix section-padding pb-0">
                        <div className="shape float-bob-y">
                            <img src="/assets/img/home-2/shape12.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center mb-0">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Our Team</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                    Meet with Our Chiefs
                                </h2>
                                <div className="sec-line mt-3">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div className="team-card-items-2">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/team-01.jpg" alt="img" />
                                            <img src="/assets/img/home-2/team-01.jpg" alt="img" />
                                            <ul className="team-icon d-flex justify-content-center align-items-center">
                                                <li>
                                                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-dribbble"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-instagram"></i></a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="content">
                                            <h3 className="title">
                                                <Link href="/team-details">Jonathan Bean</Link>
                                            </h3>
                                            <p>
                                                Burger Chiefs
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay=".4s">
                                    <div className="team-card-items-2 style-top">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/team-02.jpg" alt="img" />
                                            <img src="/assets/img/home-2/team-02.jpg" alt="img" />
                                            <ul className="team-icon d-flex justify-content-center align-items-center">
                                                <li>
                                                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-dribbble"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-instagram"></i></a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="content">
                                            <h3 className="title">
                                                <Link href="/team-details">Mike Fermalin</Link>
                                            </h3>
                                            <p>
                                                Burger Chiefs
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay=".6s">
                                    <div className="team-card-items-2 style-top">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/team-03.jpg" alt="img" />
                                            <img src="/assets/img/home-2/team-03.jpg" alt="img" />
                                            <ul className="team-icon d-flex justify-content-center align-items-center">
                                                <li>
                                                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-dribbble"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-instagram"></i></a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="content">
                                            <h3 className="title">
                                                <Link href="/team-details">Amena Mariam</Link>
                                            </h3>
                                            <p>
                                                Burger Chiefs
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay=".8s">
                                    <div className="team-card-items-2">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/team-04.jpg" alt="img" />
                                            <img src="/assets/img/home-2/team-04.jpg" alt="img" />
                                            <ul className="team-icon d-flex justify-content-center align-items-center">
                                                <li>
                                                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#">
                                                        <i className="fab fa-twitter"></i>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-dribbble"></i></a>
                                                </li>
                                                <li>
                                                    <a href="#"><i className="fab fa-instagram"></i></a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="content">
                                            <h3 className="title">
                                                <Link href="/team-details">Sarah Morgan</Link>
                                            </h3>
                                            <p>
                                                Burger Chiefs
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
