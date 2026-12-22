"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type BannerItem = {
  src: string;
  alt: string;
  href: string;
  ariaLabel: string;
  ctaLabel: string;
  isCateringModal?: boolean;
};

const CATERING_PDF_URL = "/Khalil_Biryani_Catering_Menu.pdf";
const CATERING_PDF_NAME = "Khalil_Biryani_Catering_Menu.pdf";

const banners: BannerItem[] = [
  {
    src: "/1.webp",
    alt: "Khalil Biryani Jamaica",
    href: "/shop?category=kacchi-biriani",
    ariaLabel: "Shop Biryani",
    ctaLabel: "Shop Biryani",
  },
  {
    src: "/2.webp",
    alt: "Khalil Biryani Mango Lacchi",
    href: "/shop?category=mango-lacchi",
    ariaLabel: "Shop Mango Lacchi",
    ctaLabel: "Shop Mango Lacchi",
  },
  {
    src: "/3.webp",
    alt: "Khalil Biryani Borhani",
    href: "/shop?category=borhani",
    ariaLabel: "Shop Borhani",
    ctaLabel: "Shop Borhani",
  },
  {
    src: "/4.webp",
    alt: "Khalil Catering Services",
    href: "/catering",
    ariaLabel: "Open Catering Options",
    ctaLabel: "Shop Catering",
    isCateringModal: true,
  },
];

function triggerPdfDownload(url: string, fileName: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function CustomBanner() {
  const [showCateringModal, setShowCateringModal] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!showCateringModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowCateringModal(false);
        setShowPdfPreview(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showCateringModal]);

  const closeModal = () => {
    setShowCateringModal(false);
    setShowPdfPreview(false);
  };

  const modalContent =
    mounted && showCateringModal
      ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catering-modal-title"
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2147483647,
            backgroundColor: "rgba(17, 12, 12, 0.72)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            overflowY: "auto",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: showPdfPreview ? "860px" : "520px",
              maxHeight: "90vh",
              backgroundColor: "#ffffff",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 28px 64px rgba(0, 0, 0, 0.35)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                background:
                  "linear-gradient(135deg, #4a0b12 0%, #6d121c 100%)",
                color: "#ffffff",
                padding: "22px 26px 18px",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#fbbf24",
                  marginBottom: "6px",
                }}
              >
                Khalil Biryani Jamaica
              </span>
              <h3
                id="catering-modal-title"
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  margin: 0,
                  color: "#ffffff",
                }}
              >
                Catering Services
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.85)",
                  margin: "6px 0 0",
                }}
              >
                Choose how you&apos;d like to explore our catering menu.
              </p>
              <button
                type="button"
                aria-label="Close modal"
                onClick={closeModal}
                style={{
                  position: "absolute",
                  top: "18px",
                  right: "18px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                  color: "#ffffff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                <i className="fa-regular fa-xmark" />
              </button>
            </div>

            <div
              style={{
                padding: "20px 26px 26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                backgroundColor: "#ffffff",
                overflowY: "auto",
              }}
            >
              {/* 1. PDF Menu */}
              <button
                type="button"
                className={`kbh-modal-option${showPdfPreview ? " active" : ""}`}
                onClick={() => setShowPdfPreview((prev) => !prev)}
              >
                <span className="kbh-option-icon pdf">
                  <i className="fa-regular fa-file-pdf" />
                </span>
                <span className="kbh-option-text">
                  <span className="kbh-option-title">
                    {showPdfPreview ? "Hide PDF Menu" : "PDF Menu"}
                  </span>
                  <span className="kbh-option-desc">
                    Preview the catering menu PDF right below
                  </span>
                </span>
                <i
                  className={`fa-regular ${showPdfPreview ? "fa-chevron-up" : "fa-eye"
                    } kbh-option-arrow`}
                />
              </button>

              {/* Embedded PDF directly under PDF Menu */}
              {showPdfPreview && (
                <div
                  style={{
                    borderRadius: "16px",
                    border: "1px solid #e5e7eb",
                    overflow: "hidden",
                    backgroundColor: "#f9fafb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderBottom: "1px solid #e5e7eb",
                      backgroundColor: "#faf9f6",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#111827",
                    }}
                  >
                    <span>{CATERING_PDF_NAME}</span>
                    <a
                      href={CATERING_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#e65100",
                        textDecoration: "none",
                        fontWeight: 700,
                      }}
                    >
                      Open full tab{" "}
                      <i className="fa-regular fa-arrow-up-right-from-square" />
                    </a>
                  </div>
                  <iframe
                    src={`${CATERING_PDF_URL}#view=FitH`}
                    title="Khalil Biryani Catering Menu PDF"
                    style={{
                      width: "100%",
                      height: "420px",
                      border: "none",
                      display: "block",
                      backgroundColor: "#ffffff",
                    }}
                  />
                </div>
              )}

              {/* 2. Catering Items */}
              <Link
                href="/catering"
                className="kbh-modal-option"
                onClick={closeModal}
              >
                <span className="kbh-option-icon menu">
                  <i className="fa-regular fa-utensils" />
                </span>
                <span className="kbh-option-text">
                  <span className="kbh-option-title">Catering Items</span>
                  <span className="kbh-option-desc">
                    View trays, pricing &amp; order online
                  </span>
                </span>
                <i className="fa-regular fa-arrow-right kbh-option-arrow" />
              </Link>

              {/* 3. Download PDF */}
              <button
                type="button"
                className="kbh-modal-option"
                onClick={() =>
                  triggerPdfDownload(CATERING_PDF_URL, CATERING_PDF_NAME)
                }
              >
                <span className="kbh-option-icon download">
                  <i className="fa-regular fa-download" />
                </span>
                <span className="kbh-option-text">
                  <span className="kbh-option-title">Download PDF</span>
                  <span className="kbh-option-desc">
                    Save {CATERING_PDF_NAME} to your device
                  </span>
                </span>
                <i className="fa-regular fa-arrow-down-to-line kbh-option-arrow" />
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )
      : null;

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
          padding: 0;
          border: none;
          text-align: left;
          cursor: pointer;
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

        .kbh-modal-option {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 16px;
          border: 1px solid #eceae4;
          background: #faf9f6;
          text-decoration: none;
          text-align: left;
          cursor: pointer;
          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .kbh-modal-option:hover,
        .kbh-modal-option.active {
          transform: translateY(-2px);
          border-color: #e65100;
          background: #fff7ed;
          box-shadow: 0 8px 20px rgba(230, 81, 0, 0.12);
        }

        .kbh-option-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          border-radius: 12px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          color: #ffffff;
        }

        .kbh-option-icon.pdf {
          background: linear-gradient(135deg, #dc2626, #991b1b);
        }

        .kbh-option-icon.menu {
          background: linear-gradient(135deg, #e65100, #c2410c);
        }

        .kbh-option-icon.download {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
        }

        .kbh-option-text {
          flex: 1;
          min-width: 0;
        }

        .kbh-option-title {
          display: block;
          font-size: 15px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 2px;
        }

        .kbh-option-desc {
          display: block;
          font-size: 12.5px;
          color: #6b7280;
        }

        .kbh-option-arrow {
          color: #9ca3af;
          font-size: 14px;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .kbh-modal-option:hover .kbh-option-arrow,
        .kbh-modal-option.active .kbh-option-arrow {
          color: #e65100;
          transform: translateX(4px);
        }
      `}</style>

      <div className="container">
        <div className="row g-4 justify-content-center align-items-stretch p-0">
          {banners.map((banner) => {
            const content = (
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
            );

            return (
              <div
                key={banner.alt}
                className="col-12 col-md-6 col-lg-3 kbh-col"
              >
                {banner.isCateringModal ? (
                  <button
                    type="button"
                    aria-label={banner.ariaLabel}
                    className="promo-banner-card"
                    onClick={() => setShowCateringModal(true)}
                  >
                    {content}
                  </button>
                ) : (
                  <Link
                    href={banner.href}
                    aria-label={banner.ariaLabel}
                    className="promo-banner-card"
                  >
                    {content}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {modalContent}
    </section>
  );
}