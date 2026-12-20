"use client";

import Link from "next/link";
import { useState } from "react";

const pages = ["01", "02", "03", "next"] as const;
type Page = (typeof pages)[number];

export default function BlogPagination() {
  const [activePage, setActivePage] = useState<Page>("next");

  return (
    <div className="page-nav-wrap text-center">
      <ul>
        {pages.map((page) => (
          <li className={activePage === page ? "active" : undefined} key={page}>
            <Link
              className="page-numbers"
              href="#news-posts"
              aria-current={activePage === page ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setActivePage(page);
              }}
            >
              {page}
            </Link>Link
          </li>
        ))}
      </ul>
    </div>
  );
}
