"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";

type NavItem = {
  label: string;
  href?: string;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  {
    label: "Home",
    children: [
      { label: "Home 4 (Default)", href: "/" },
      { label: "Home 1 · Fast Food", href: "/foodies/index.html" },
      { label: "Home 2 · Pizza Restaurant", href: "/foodies/index-2.html" },
      { label: "Home 3 · Food Delivery", href: "/foodies/index-3.html" },
      { label: "Home 4 · Burger Restaurant", href: "/foodies/index-4.html" },
      { label: "Home 5 · Ice Cream", href: "/foodies/index-5.html" },
      { label: "Home 6 · Ice Cream Shop", href: "/foodies/index-6.html" },
      { label: "Home 7 · Daily Specials", href: "/foodies/index-7.html" },
      { label: "Home 8 · Coffee & Tea", href: "/foodies/index-8.html" },
      { label: "Home 9 · Food Delivery", href: "/foodies/index-9.html" },
      { label: "Home 10 · Healthy Food", href: "/foodies/index-10.html" },
      { label: "Home 11 · Drinks & Nights", href: "/foodies/index-11.html" },
    ],
  },
  { label: "Menu", href: "/menu" },
  {
    label: "Pages",
    children: [
      {
        label: "Our Chefs",
        children: [
          { label: "Our Chefs", href: "/team" },
          { label: "Chefs Details", href: "/team-details" },
        ],
      },
      { label: "Our History", href: "/history" },
      { label: "Reservation", href: "/reservation" },
      { label: "Testimonial", href: "/testimonial" },
      { label: "Our Gallery", href: "/gallery" },
      { label: "FAQ Page", href: "/faq" },
      { label: "Order Tracking", href: "/order-tracking" },
      { label: "View Tracking", href: "/view-order-tracking" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Sign Up", href: "/sign-up" },
      { label: "Sign In", href: "/sign-in" },
      { label: "Forget Password", href: "/forget-password" },
      { label: "Verify Email", href: "/verify" },
      { label: "New Password", href: "/new-password" },
      { label: "Coming Soon", href: "/coming-soon" },
      { label: "403 Error", href: "/403" },
      { label: "500 Error", href: "/500" },
      { label: "Error 404", href: "/404" },
    ],
  },
  { label: "About", href: "/about" },
  {
    label: "Shop",
    children: [
      { label: "Shop Grid", href: "/shop" },
      { label: "Shop List", href: "/shop-list" },
      { label: "Shop Grid Sidebar", href: "/shop-grid-sidebar" },
      { label: "Shop List Sidebar", href: "/shop-list-sidebar" },
      { label: "Shop Details", href: "/shop-details" },
      { label: "Shop Cart", href: "/shop-cart" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    label: "Blog",
    children: [
      { label: "Blog Grid", href: "/news-grid" },
      { label: "Blog Standard", href: "/news" },
      { label: "Blog Details", href: "/news-details" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Boolean(item.children?.length);
  const appRoute = item.href?.startsWith("/") ? item.href : undefined;
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (hasChildren) {
      event.preventDefault();
      setExpanded((value) => !value);
    } else {
      onNavigate();
    }
  };

  return (
    <li className={hasChildren ? "has-dropdown" : undefined}>
      {appRoute ? (
        <Link
          href={appRoute}
          aria-haspopup={hasChildren ? "true" : undefined}
          aria-expanded={hasChildren ? expanded : undefined}
          onClick={handleClick}
        >
          {item.label}
        </Link>
      ) : (
        <a
          href={item.href ?? "#"}
          aria-haspopup={hasChildren ? "true" : undefined}
          aria-expanded={hasChildren ? expanded : undefined}
          onClick={handleClick}
        >
          {item.label}
        </a>
      )}
      {hasChildren && (
        <>
          <button
            className="mean-expand"
            type="button"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label}`}
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            <i className={`fa-regular ${expanded ? "fa-minus" : "fa-plus"}`} />
          </button>
          <ul className="submenu" hidden={!expanded}>
            {item.children?.map((child) => (
              <MobileNavItem
                key={child.label}
                item={child}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </>
      )}
    </li>
  );
}

export default function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="mobile-menu fix mean-container">
      <nav className="mean-nav" aria-label="Mobile navigation">
        <ul>
          {navItems.map((item) => (
            <MobileNavItem
              key={item.label}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
}
