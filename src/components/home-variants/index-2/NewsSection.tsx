import Link from "next/link";

export default function NewsSection() {
  return (
    <>
      <section className="news-section-two fix section-padding pt-0">
                        <div className="shape-1 bz-gsap-animate-circle d-none d-xxl-block">
                            <img src="/assets/img/home-2/news-shape-1.png" alt="img" />
                        </div>
                        <div className="shape-2 d-none d-xxl-block">
                            <img src="/assets/img/home-2/news-shape-2.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Our Blog & News</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                Latest Our Insights & News
                                </h2>
                                <div className="sec-line mt-3 mb-0">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="news-box-items-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/news-01.jpg" alt="img" />
                                            <div className="date-box">
                                                <span>25</span>
                                                <p>Sep</p>
                                            </div>
                                        </div>
                                        <div className="content-box">
                                            <div className="content">
                                                <p>
                                                    e-Learning
                                                </p>
                                                <h3 className="title">
                                                    <Link href="/news-details">Meet Success the Cale Smashing
                                                    Book By Addy Osmania </Link>
                                                </h3>
                                            </div>
                                            <ul>
                                                <li>
                                                   <img src="/assets/img/home-2/user.png" alt="" /> Roger J. Spaulding
                                                </li>
                                                <li>
                                                   <img src="/assets/img/home-2/comments.png" alt="" /> Comments(5)
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="news-box-items-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/news-02.jpg" alt="img" />
                                            <div className="date-box">
                                                <span>27</span>
                                                <p>Sep</p>
                                            </div>
                                        </div>
                                        <div className="content-box">
                                            <div className="content">
                                                <p>
                                                    e-Learning
                                                </p>
                                                <h3 className="title">
                                                    <Link href="/news-details">Best Fast Food Recipes You Can Easily Make at Home </Link>
                                                </h3>
                                            </div>
                                            <ul>
                                                <li>
                                                   <img src="/assets/img/home-2/user.png" alt="" /> Roger J. Spaulding
                                                </li>
                                                <li>
                                                   <img src="/assets/img/home-2/comments.png" alt="" /> Comments(5)
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                 <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                                    <div className="news-box-items-two">
                                        <div className="thumb">
                                            <img src="/assets/img/home-2/news-03.jpg" alt="img" />
                                            <div className="date-box">
                                                <span>29</span>
                                                <p>Sep</p>
                                            </div>
                                        </div>
                                        <div className="content-box">
                                            <div className="content">
                                                <p>
                                                    e-Learning
                                                </p>
                                                <h3 className="title">
                                                    <Link href="/news-details">Fast Food Trends That Are Changing the Way We Eat </Link>
                                                </h3>
                                            </div>
                                            <ul>
                                                <li>
                                                   <img src="/assets/img/home-2/user.png" alt="" /> Roger J. Spaulding
                                                </li>
                                                <li>
                                                   <img src="/assets/img/home-2/comments.png" alt="" /> Comments(5)
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
