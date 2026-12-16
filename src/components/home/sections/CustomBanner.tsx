"use client";

import Link from "next/link";

const banners = [
    {
        src: "/1.png",
        alt: "Khalil Biryani Jamaica",
        href: "/shop?category=kacchi-biriani",
        ariaLabel: "Shop Biryani",
        ctaLabel: "Shop Biryani",
    },
    {
        src: "/2.png",
        alt: "Khalil Biryani Mango Lacchi",
        href: "/shop?category=mango-lacchi",
        ariaLabel: "Shop Mango Lacchi",
        ctaLabel: "Shop Mango Lacchi",
    },
    {
        src: "/3.png",
        alt: "Khalil Biryani Borhani",
        href: "/shop?category=borhani",
        ariaLabel: "Shop Borhani",
        ctaLabel: "Shop Borhani",
    },
];

export default function CustomBanner() {
    return (
        <section
            className="kbh-bs-banner py-5"
            style={{ backgroundColor: "#fff" }}
        >
            <style jsx global>{`
  .kbh-bs-banner .kbh-col {
    min-width: 0;
  }

  .promo-banner-card {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 16px;
    overflow: hidden;
    background: #4a0b12;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    transition:
      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: transform;
  }

  .promo-banner-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.22);
  }

  .promo-banner-card .thumb {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .promo-banner-card .thumb > img {
    width: 100%;
    height: 100%;
    max-width: 100%;
    object-fit: cover;
    display: block;
    transition:
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.5s ease;
    will-change: transform;
  }

  .promo-banner-card:hover .thumb > img {
    transform: scale(1.06);
    filter: brightness(1.04);
  }

  .promo-banner-card .thumb::after {
    content: "";
    position: absolute;
    top: 0;
    left: -120%;
    width: 70%;
    height: 100%;
    background: linear-gradient(
      115deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.22) 50%,
      rgba(255, 255, 255, 0) 100%
    );
    transform: skewX(-20deg);
    transition: left 0.75s ease;
    pointer-events: none;
    z-index: 2;
  }

  .promo-banner-card:hover .thumb::after {
    left: 140%;
  }

  .promo-cta-pill {
    position: absolute;
    left: 16px;
    bottom: 16px;
    z-index: 3;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 15px;
    border-radius: 999px;
    background: rgba(24, 6, 9, 0.82);
    backdrop-filter: blur(4px);
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    opacity: 0;
    transform: translateY(8px);
    transition: all 0.35s ease;
  }

  .promo-banner-card:hover .promo-cta-pill {
    opacity: 1;
    transform: translateY(0);
    background: #e65100;
  }

  .promo-cta-pill i {
    transition: transform 0.3s ease;
  }

  .promo-banner-card:hover .promo-cta-pill i {
    transform: translateX(4px);
  }
`}</style>

            <div className="container">
                <div className="row g-4 justify-content-center align-items-stretch p-0">
                    {banners.map((banner) => (
                        <div
                            key={banner.href}
                            className="col-12 col-md-6 col-lg-4 kbh-col"
                        >
                            <Link
                                href={banner.href}
                                aria-label={banner.ariaLabel}
                                className="promo-banner-card"
                            >
                                <div className="thumb">
                                    <img
                                        src={banner.src}
                                        className="img-fluid"
                                        alt={banner.alt}
                                    />
                                    <span className="promo-cta-pill">
                                        {banner.ctaLabel} <i className="fa-regular fa-arrow-right" />
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}