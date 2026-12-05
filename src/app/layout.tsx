import type { Metadata } from "next";
import type { ReactNode } from "react";
import Index3Header from "@/components/home-variants/index-3/Index3Header";
import AuthHydrator from "@/components/auth/AuthHydrator";
import { ShopProvider } from "@/components/shop/ShopProvider";
import mockData from "@/data/mock-data.json";
import "./globals.css";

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

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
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
            <Index3Header />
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
