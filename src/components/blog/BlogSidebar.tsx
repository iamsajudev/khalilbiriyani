"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  blogCategories,
  blogTags,
  matchesBlogFilters,
  recentPosts,
  type BlogFilters,
} from "./posts";

export default function BlogSidebar({
  onFilter,
}: {
  onFilter?: (filters: BlogFilters) => void;
}) {
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState<BlogFilters>({
    search: "",
    category: null,
    tag: null,
  });

  const applyFilters = (nextFilters: BlogFilters) => {
    setFilters(nextFilters);
    onFilter?.(nextFilters);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    applyFilters({ ...filters, search: searchText.trim() });
  };

  const visibleRecentPosts = recentPosts.filter((post) =>
    matchesBlogFilters(
      {
        title: post.title.join(" "),
        excerpt: "",
        categories: post.categories,
        tags: post.tags,
      },
      filters,
    ),
  );

  return (
    <div className="main-sideber sticky-style">
      <div className="single-sideber-widget">
        <div className="widget-title">
          <h3>Search</h3>
        </div>
        <div className="search-widget">
          <form action="#" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search here"
              aria-label="Search posts"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
            <button type="submit" aria-label="Search">
              <i className="fa-solid fa-magnifying-glass" />
            </button>
          </form>
        </div>
      </div>
      <div className="single-sideber-widget">
        <div className="widget-title">
          <h3>All Categories</h3>
        </div>
        <ul className="category-list">
          {blogCategories.map(([category, count]) => (
            <li key={category}>
              <Link
                href="#news-posts"
                aria-current={filters.category === category ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  applyFilters({
                    ...filters,
                    category: filters.category === category ? null : category,
                    tag: null,
                  });
                }}
              >
                {category}
              </Link>
              <span>({count})</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="single-sideber-widget">
        <div className="widget-title">
          <h3>Recent Post</h3>
        </div>
        <div className="recent-post-area">
          {visibleRecentPosts.map((post) => (
            <div className="recent-items" key={post.image}>
              <div className="recent-thumb">
                <img src={post.image} alt="img" />
              </div>
              <div className="recent-content">
                <h4>
                  <Link href={post.href}>
                    {post.title[0]} <br />
                    {post.title[1]}
                  </Link>
                </h4>
                <ul>
                  <li>{post.date}</li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="single-sideber-widget mb-0">
        <div className="widget-title">
          <h3>Tags</h3>
        </div>
        <div className="tagcloud">
          {blogTags.map((tag) => (
            <Link
              href="#news-posts"
              key={tag}
              aria-current={filters.tag === tag ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                applyFilters({
                  ...filters,
                  tag: filters.tag === tag ? null : tag,
                  category: null,
                });
              }}
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
