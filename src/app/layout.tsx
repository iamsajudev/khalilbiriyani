import { Suspense } from "react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import AuthHydrator from "@/components/auth/AuthHydrator";
import { ShopProvider } from "@/components/shop/ShopProvider";
import mockData from "@/data/mock-data.json";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: `${mockData.company.name} | ${mockData.company.tagline}`,
  description: mockData.company.seoDescription,
  keywords: [
    "Khalil Biryani House",
    "Bangladeshi cuisine",
    "Biryani",
    "Catering",
  ],
  openGraph: {
    title: `${mockData.company.name} | ${mockData.company.tagline}`,
    description: mockData.company.seoDescription,
    type: "website",
  },
  icons: {
    icon: "/assets/img/logo/favicon.svg",
  },
};

const restaurantStructuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: mockData.company.name,
  url: mockData.company.website,
  description: mockData.company.description,
  telephone: mockData.company.phone,
  servesCuisine: "Bangladeshi",
  sameAs: mockData.company.socialLinks.map((socialLink) => socialLink.url),
  hasMenu: mockData.company.menuUrl,
};

const stylesheets = [
  "bootstrap.min.css",
  "all.min.css",
  "animate.css",
  "magnific-popup.css",
  "meanmenu.css",
  "swiper-bundle.min.css",
  "nice-select.css",
  "main.css",
];

// Runs before React hydrates to strip attributes injected by browser
// extensions (e.g. Bitdefender's `bis_skin_checked`). This prevents
// false-positive hydration mismatch errors in the console.
const extensionAttributeCleanupScript = `
  (function () {
    var ATTRS = ["bis_skin_checked", "bis_register"];
    function strip(el) {
      if (!el || el.nodeType !== 1) return;
      for (var i = 0; i < ATTRS.length; i++) {
        if (el.hasAttribute(ATTRS[i])) el.removeAttribute(ATTRS[i]);
      }
    }
    strip(document.documentElement);
    if (typeof MutationObserver === "undefined") return;
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === "attributes" && ATTRS.indexOf(m.attributeName) !== -1) {
          m.target.removeAttribute(m.attributeName);
        }
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ATTRS,
    });
    // Stop observing once hydration should be complete so we don't
    // interfere with normal app behavior.
    setTimeout(function () {
      observer.disconnect();
    }, 5000);
  })();
`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script
          dangerouslySetInnerHTML={{ __html: extensionAttributeCleanupScript }}
        />
        {stylesheets.map((stylesheet) => (
          <link
            key={stylesheet}
            rel="stylesheet"
            href={`/assets/css/${stylesheet}`}
          />
        ))}
      </head>
      <body suppressHydrationWarning>
        <ShopProvider>
          <div className="page-wrapper">
            <AuthHydrator />
            <Suspense fallback={null}>
              <SiteHeader />
            </Suspense>
            {children}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(restaurantStructuredData).replace(
                /</g,
                "\\u003c",
              ),
            }}
          />
        </ShopProvider>
      </body>
    </html>
  );
}