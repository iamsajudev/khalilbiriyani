"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  isNavigationItemActive,
  navItems,
  type NavItem,
} from "@/components/layout/nav-items";

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hasChildren = Boolean(item.children?.length);
  const isActive = isNavigationItemActive(item.href, pathname, searchParams);
  const [expandedOverride, setExpandedOverride] = useState<boolean | null>(null);
  const expanded = expandedOverride ?? (isActive && hasChildren);
  const submenuId = `mobile-submenu-${item.label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <li className={`mobile-nav-item${hasChildren ? " has-children" : ""}`}>
      <div className="mobile-nav-link-row">
        <Link
          href={item.href}
          className={`mobile-nav-link${isActive ? " active" : ""}`}
          aria-current={isActive ? "page" : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            className="mobile-nav-expand"
            type="button"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label}`}
            aria-expanded={expanded}
            aria-controls={submenuId}
            onClick={() =>
              setExpandedOverride((value) =>
                !(value ?? (isActive && hasChildren)),
              )
            }
          >
            <i
              className="fa-solid fa-chevron-down"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
      {hasChildren && (
        <ul
          id={submenuId}
          className="mobile-nav-submenu"
          hidden={!expanded}
        >
          {item.children?.map((child) => (
            <MobileNavItem
              key={child.href}
              item={child}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <ul className="mobile-nav-list">
        {navItems.map((item) => (
          <MobileNavItem
            key={item.href}
            item={item}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </nav>
  );
}
