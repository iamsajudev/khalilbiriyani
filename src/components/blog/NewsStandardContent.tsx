"use client";

import { useState } from "react";
import Link from "next/link";
import BlogPagination from "./BlogPagination";
import BlogSidebar from "./BlogSidebar";
import { matchesBlogFilters, standardPosts, type BlogFilters } from "./posts";

export default function NewsStandardContent() {
  const [filters, setFilters] = useState<BlogFilters>({
    search: "",
    category: null,
    tag: null,
  });
  const filteredPosts = standardPosts.filter((post) =>
    matchesBlogFilters(post, filters),
  );

  return (
    <section className="news-standard-section section-padding">
      <div className="container">
        <div className="news-standard-wrapper">
          <div className="row g-4">
            <div className="col-12 col-lg-8">
              <div className="news-standard-items">
                <div id="news-posts">
                  {filteredPosts.map((post, index) => (
                    <div
                      className={`news-card-items-4${index === filteredPosts.length - 1 ? " mb-0" : ""}`}
                      key={post.image}
                    >
                      <div className="news-image">
                        <img src={post.image} alt="img" />
                      </div>
                      <div className="news-content">
                        <ul className="date-list">
                          <li>
                            <i className="fa-solid fa-calendar-days" />
                            {post.date}
                          </li>
                          <li>
                            <i className="fa-solid fa-comments" />
                            {post.comments}
                          </li>
                        </ul>
                        <h2>
                          <Link href="/news-details">{post.title}</Link>
                        </h2>
                        <p>{post.excerpt}</p>
                        <Link href="/news-details" className="theme-btn small-btn">
                          Read More <i className="fa-solid fa-arrow-right" />
                        </Link>
                      </div>
                    </div>
                  ))}
                  {filteredPosts.length === 0 && (
                    <p className="mb-0">No posts found.</p>
                  )}
                </div>
                <BlogPagination />
              </div>
            </div>
            <div className="col-lg-4 col-12">
              <BlogSidebar onFilter={setFilters} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
