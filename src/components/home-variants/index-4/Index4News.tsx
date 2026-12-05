import Link from "next/link";

export default function Index4News() {
  return (
    <>
<section className="news-section-3 section-padding fix">
                        <div className="left-shape float-bob-y">
                            <img src="/assets/img/home-3/chili-2.png" alt="img" />
                        </div>
                        <div className="right-shape float-bob-y">
                            <img src="/assets/img/home-3/news-shape.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Our Blog & News</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                    Latest Our Insights & News
                                </h2>
                                <div className="sec-line mt-3 mb-4">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                            </div>
                            <div className="news-wrapper-3">
                                <div className="row g-4">
                                    <div className="col-xl-6 col-lg-7">
                                        <div className="news-mini-card wow fadeInUp" data-wow-delay=".3s">
                                            <div className="news-image">
                                                <img src="/assets/img/home-4/news-1.jpg" alt="img" />
                                            </div>
                                            <div className="news-content">
                                                <ul>
                                                    <li>
                                                        <img src="/assets/img/home-3/user.png" alt="img" />
                                                        Admin
                                                    </li>
                                                    <li>
                                                        <img src="/assets/img/home-3/calender.png" alt="img" />
                                                        October 2, 2026
                                                    </li>
                                                </ul>
                                                <h3 className="title">
                                                    <Link href="/news-details">Top 10 Fast Food Items You Must <br /> Try at Least Once</Link>
                                                </h3>
                                                <Link href="/news-details" className="link-btn">
                                                    <span className="text">
                                                        <span className="text-default">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                        <span className="text-hover">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="news-mini-card style-2 wow fadeInUp" data-wow-delay=".5s">
                                            <div className="news-image">
                                                <img src="/assets/img/home-4/news-2.jpg" alt="img" />
                                            </div>
                                            <div className="news-content">
                                                <ul>
                                                    <li>
                                                        <img src="/assets/img/home-3/user.png" alt="img" />
                                                        Admin
                                                    </li>
                                                    <li>
                                                        <img src="/assets/img/home-3/calender.png" alt="img" />
                                                        October 2, 2026
                                                    </li>
                                                </ul>
                                                <h3 className="title">
                                                    <Link href="/news-details">The Ultimate Guide to Popular Fast <br /> Foods Around the World</Link>
                                                </h3>
                                                <Link href="/news-details" className="link-btn">
                                                    <span className="text">
                                                        <span className="text-default">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                        <span className="text-hover">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="news-mini-card style-2 wow fadeInUp" data-wow-delay=".7s">
                                            <div className="news-image">
                                                <img src="/assets/img/home-4/news-3.jpg" alt="img" />
                                            </div>
                                            <div className="news-content">
                                                <ul>
                                                    <li>
                                                        <img src="/assets/img/home-3/user.png" alt="img" />
                                                        Admin
                                                    </li>
                                                    <li>
                                                        <img src="/assets/img/home-3/calender.png" alt="img" />
                                                        October 2, 2026
                                                    </li>
                                                </ul>
                                                 <h3 className="title">
                                                    <Link href="/news-details">Best Fast Food Recipes You Can <br /> Easily Make at Home</Link>
                                                </h3>
                                                <Link href="/news-details" className="link-btn">
                                                    <span className="text">
                                                        <span className="text-default">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                        <span className="text-hover">Read More  <i className="fa-regular fa-arrow-up-right"></i></span>
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-6 col-lg-5 wow fadeInUp" data-wow-delay=".3s">
                                        <div className="news-card-item-3">
                                            <div className="news-image">
                                                <img src="/assets/img/home-4/news-4.jpg" alt="img" />
                                            </div>
                                            <div className="news-content">
                                                <ul>
                                                    <li>
                                                        <img src="/assets/img/home-3/user.png" alt="img" />
                                                        Admin
                                                    </li>
                                                    <li>
                                                        <img src="/assets/img/home-3/calender.png" alt="img" />
                                                        October 2, 2026
                                                    </li>
                                                </ul>
                                                <h3>
                                                    <Link href="/news-details">Fast Food Trends That Are Changing the Way We Eat</Link>
                                                </h3>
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
