import Link from "next/link";

const newsData = [
  {
    id: 1,
    category: "Biryani Specials",
    title: "The Secret Behind Our Authentic Kacchi Biryani",
    author: "Chef Khalil",
    role: "Head Chef",
    image: "/assets/img/home-9/news-01.png",
    authorImg: "/assets/img/home-9/client-1.png",
    day: "15",
    month: "AUG",
    year: "2026",
    comments: "120",
  },
  {
    id: 2,
    category: "Healthy Choices",
    title: "5 Reasons Why Our Tandoori Chicken is a Must-Try",
    author: "Rahim Ahmed",
    role: "Food Critic",
    image: "/assets/img/home-9/news-02.png",
    authorImg: "/assets/img/home-9/client-2.png",
    day: "12",
    month: "SEP",
    year: "2026",
    comments: "85",
  },
  {
    id: 3,
    category: "Kebab & Grill",
    title: "Perfecting the Art of Seekh Kebab at Home",
    author: "Sarah Khan",
    role: "Guest Blogger",
    image: "/assets/img/home-9/news-03.png", // নিশ্চিত করুন এই ছবিটি আপনার public ফোল্ডারে আছে
    authorImg: "/assets/img/home-9/client-3.png",
    day: "05",
    month: "OCT",
    year: "2026",
    comments: "64",
  },
  {
    id: 4,
    category: "Desserts",
    title: "Traditional Sweets: The Story of Our Shahi Firni",
    author: "Nusrat Jahan",
    role: "Content Writer",
    image: "/assets/img/home-9/news-04.png", // নিশ্চিত করুন এই ছবিটি আপনার public ফোল্ডারে আছে
    authorImg: "/assets/img/home-9/client-4.png",
    day: "20",
    month: "OCT",
    year: "2026",
    comments: "92",
  },
];

export default function NewsSection() {
  return (
    <section className="news-section-9 section-padding pb-0 fix">
      <div className="top-shape d-none d-xxl-block">
        <img src="/assets/img/home-9/news-top.png" alt="shape" />
      </div>
      <div className="shape-1 d-none d-xxl-block">
        <img src="/assets/img/home-9/news-shape-1.png" alt="shape" />
      </div>
      <div className="shape-2 d-none d-xxl-block">
        <img src="/assets/img/home-9/news-shape-2.png" alt="shape" />
      </div>
      <div className="shape-3 d-none d-xxl-block">
        <img src="/assets/img/home-9/news-shape-3.png" alt="shape" />
      </div>
      <div className="shape-4 d-none d-xxl-block">
        <img src="/assets/img/home-9/news-shape-4.png" alt="shape" />
      </div>

      <div className="container">
        <div className="section-title text-center style-9">
          <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
            <span>Food & Flavor</span> Insights
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Explore Our <span>Latest Blogs</span>
          </h2>
          <p>
            Explore our latest articles featuring food trends, restaurant highlights, expert dining tips, and
            <br />
            delicious inspirations. Stay informed with fresh content designed just for you.
          </p>
        </div>

        <div className="swiper news-slider-9">
          <div className="swiper-wrapper">
            {newsData.map((news, index) => (
              <div
                className="swiper-slide wow fadeInUp"
                data-wow-delay={`.${index * 2 + 3}s`}
                key={news.id}
              >
                <div className="news-box-items-9">
                  <div className="news-thumb">
                    <img src={news.image} alt={news.title} />
                  </div>
                  <div className="news-content">
                    <div className="news-shape">
                      <img src="/assets/img/home-9/news-shape.png" alt="shape" />
                    </div>
                    <div className="top-area">
                      <span>{news.category}</span>
                      <div className="comment">
                        <i className="fa-etch fa-solid fa-comment" />
                        {news.comments} Comments
                      </div>
                    </div>
                    <h3>
                      <Link href="/news-details">{news.title}</Link>
                    </h3>
                    <div className="news-info-items">
                      <div className="info-item">
                        <div className="image">
                          <img src={news.authorImg} alt={news.author} />
                        </div>
                        <div className="content">
                          <span>{news.author}</span>
                          <p>{news.role}</p>
                        </div>
                      </div>
                      <Link href="/news-details" className="link-btn">
                        <span className="text">
                          <span className="text-default">
                            Read More <i className="fa-regular fa-arrow-right" />
                          </span>{" "}
                          <span className="text-hover">
                            Read More <i className="fa-regular fa-arrow-right" />
                          </span>
                        </span>
                      </Link>
                    </div>
                    <div className="date-badge">
                      <div className="date-badge__top">
                        <span className="date-badge__day">{news.day}</span>{" "}
                        <span className="date-badge__month">{news.month}</span>
                      </div>
                      <div className="date-badge__year">
                        <span>{news.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <div className="swiper-dots text-center">
              <div className="dot2s" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}