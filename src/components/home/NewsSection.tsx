import Link from "next/link";

const articles = [
  { day: "20", image: "news-1.jpg", title: "In Fast Food Really Getting Healthier? What You Need Know", delay: ".3s" },
  { day: "25", image: "news-2.jpg", title: "Best Fast Food Recipes You Can Easily Make at Home", delay: ".5s" },
  { day: "28", image: "news-3.jpg", title: "Fast Food Trends That Are Changing the Way We Eat", delay: ".7s" },
];

export default function NewsSection() {
  return (
    <section className="news-section section-padding pt-0">
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our Blog &amp; News
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Latest Our Insights &amp; News
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="row">
          {articles.map(({ day, image, title, delay }) => (
            <div
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={delay}
              key={image}
            >
              <div className="news-box-items">
                <div className="thumb">
                  <img src={`/assets/img/home-1/${image}`} alt="img" />
                  <div className="date-items">
                    <span className="date">{day}</span>
                    <span className="month">JUN</span>
                  </div>
                </div>
                <div className="content">
                  <ul>
                    <li>
                      <img src="/assets/img/home-1/user.png" alt="" />
                      John Smith
                    </li>
                    <li>
                      <img src="/assets/img/home-1/comments.png" alt="" />
                      Comments (3)
                    </li>
                  </ul>
                  <h3 className="title">
                    <Link href="/news-details">{title}</Link>
                  </h3>
                  <Link href="/news-details" className="link-btn">
                    <span className="text">
                      <span className="text-default">
                        Read More <i className="fa-regular fa-arrow-up-right" />
                      </span>
                      <span className="text-hover">
                        Read More <i className="fa-regular fa-arrow-up-right" />
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
