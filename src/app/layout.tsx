import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import { ShopProvider } from "@/components/shop/ShopProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "KhalilBiriyani | Fresh, Flavorful Biryani",
  description:
    "Discover freshly prepared biryani and signature dishes at KhalilBiriyani.",
  icons: {
    icon: "/assets/img/logo/favicon.svg",
  },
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
            <Header />
            {children}
          </div>
        </ShopProvider>
      </body>
    </html>
  );
}
