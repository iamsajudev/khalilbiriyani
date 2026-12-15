import Link from "next/link";
import BlogPagination from "./BlogPagination";
import { gridPosts } from "./posts";

export default function NewsGridContent() {
  return (
    <section className="news-section-two fix section-padding">
      <div className="container">
        <div className="row g-4" id="news-posts">
          {gridPosts.map(({ image, day, month, title, delay }) => (
            <div
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={delay}
              key={image}
            >
              <div className="news-box-items-two mt-0">
                <div className="thumb">
                  <img src={`/assets/img/inner/${image}`} alt="img" />
                  <div className="date-box">
                    <span>{day}</span>
                    <p>{month}</p>
                  </div>
                </div>
                <div className="content-box">
                  <div className="content">
                    <p>e-Learning</p>
                    <h2 className="title">
                      <Link href="/news-details">{title}</Link>
                    </h2>
                  </div>
                  <ul>
                    <li>
                      <img src="/assets/img/home-2/user.png" alt="" />
                      Roger J. Spaulding
                    </li>
                    <li>
                      <img src="/assets/img/home-2/comments.png" alt="" />
                      Comments(5)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        <BlogPagination />
      </div>
    </section>
  );
}
