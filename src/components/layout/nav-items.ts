export type NavItem = {
  href: string;
  label: string;
  children?: NavItem[];
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  {
    href: "/catering",
    label: "Catering",
    children: [
      { href: "/catering", label: "All Catering" },
      { href: "/catering?category=curry", label: "Curry" },
      { href: "/catering?category=biryani-and-rice", label: "Biryani & Rice" },
      { href: "/catering?category=kababs-and-sides", label: "Kababs & Sides" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/news", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function isNavigationItemActive(
  href: string,
  pathname: string | null,
  searchParams: Pick<URLSearchParams, "get">,
) {
  if (!pathname) return false;

  const [route, query] = href.split("?", 2);
  const isExactRoute = pathname === route;
  const isNestedRoute = pathname.startsWith(`${route}/`);

  if (!isExactRoute && !(query === undefined && isNestedRoute)) {
    return false;
  }

  if (!query) return true;

  return Array.from(new URLSearchParams(query)).every(
    ([key, value]) => searchParams.get(key) === value,
  );
}
