import { Suspense } from "react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import AuthHydrator from "@/components/auth/AuthHydrator";
import { ShopProvider } from "@/components/shop/ShopProvider";
import "./globals.css";
import Script from "next/script";
import { getSiteInformation } from "@/lib/site-information";

export async function generateMetadata(): Promise<Metadata> {
  const siteInfo = await getSiteInformation();
  const settings = siteInfo?.settings;
  const seo = settings?.seo;

  const siteName = settings?.website_name || "Khalil Biryani House";
  const siteMotto = settings?.site_motto || "Authentic Bangladeshi Cuisine";
  const title = seo?.meta_title || `${siteName} | ${siteMotto}`;
  const description =
    seo?.meta_description ||
    settings?.footer_description ||
    "Authentic Bangladeshi Biryani and traditional Mughlai cuisine.";

  const keywords = seo?.meta_keyword
    ? seo.meta_keyword
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean)
    : ["Khalil Biryani House", "Bangladeshi cuisine", "Biryani", "Catering"];

  const iconUrl =
    settings?.branding?.site_favicon || "/assets/img/logo/favicon.svg";

  return {
    title,
    description,
    keywords,
    alternates: seo?.canonical_url
      ? { canonical: seo.canonical_url }
      : undefined,
    openGraph: {
      title: seo?.og_title || title,
      description: seo?.og_description || description,
      type: "website",
      url: seo?.site_url || undefined,
      images: seo?.og_image ? [{ url: seo.og_image }] : undefined,
    },
    icons: {
      icon: iconUrl,
    },
  };
}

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
    setTimeout(function () {
      observer.disconnect();
    }, 5000);
  })();
`;

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const siteInfo = await getSiteInformation();
  const settings = siteInfo?.settings;

  const siteUrl = settings?.seo?.site_url?.replace(/\/+$/, "") || "";
  const restaurantStructuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: settings?.website_name || "Khalil Biryani House",
    url: siteUrl || undefined,
    description:
      settings?.footer_description || settings?.seo?.meta_description || undefined,
    telephone: settings?.contact?.phones?.[0]?.phone || undefined,
    email: settings?.contact?.emails?.[0]?.email || undefined,
    address: settings?.contact?.addresses?.[0]?.address || undefined,
    servesCuisine: "Bangladeshi",
    sameAs: settings?.social_links?.map((socialLink) => socialLink.url) ?? [],
    hasMenu: siteUrl ? `${siteUrl}/menu` : undefined,
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Script
          id="extension-attribute-cleanup"
          strategy="beforeInteractive"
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
                "\\u003c"
              ),
            }}
          />
        </ShopProvider>
      </body>
    </html>
  );
}