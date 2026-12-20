"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";

type NavItem = {
  label: string;
  href?: string;
  reload?: boolean;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/news" },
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
      {appRoute && !item.reload ? (
        <Link
          href={appRoute}
          aria-haspopup={hasChildren ? "true" : undefined}
          aria-expanded={hasChildren ? expanded : undefined}
          onClick={handleClick}
        >
          {item.label}
        </Link>
      ) : (
        <Link
          href={item.href ?? "#"}
          aria-haspopup={hasChildren ? "true" : undefined}
          aria-expanded={hasChildren ? expanded : undefined}
          onClick={handleClick}
        >
          {item.label}
        </Link>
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
