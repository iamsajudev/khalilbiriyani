"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import OrderButtons from "@/components/shop/OrderButtons";

const HERO_BG = "/hero-banner.gif";

const POPULAR_ITEMS = [
  { label: "Kacchi Biriyani", href: "/shop?category=kacchi" },
  { label: "Mutton Biriyani", href: "/shop?category=mutton-biriyani" },
  { label: "Chicken Biriyani", href: "/shop?category=chicken-biriyani" },
  { label: "Beef Tehari", href: "/shop?category=tehari" },
  { label: "Shahi Morog Polao", href: "/shop?category=morog-polao" },
  { label: "Borhani & Firni", href: "/shop?category=drinks-desserts" },
];

export default function HeroSection() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!orderModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOrderModalOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [orderModalOpen]);

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOrderModalOpen(true);
  };

  const modalContent = orderModalOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose an ordering platform"
      onClick={() => setOrderModalOpen(false)}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        opacity: 1,
        visibility: "visible",
        pointerEvents: "auto",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "#ffffff",
          color: "#111827",
          borderRadius: "16px",
          maxWidth: "580px",
          width: "100%",
          padding: "28px 24px",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.45)",
          position: "relative",
          textAlign: "center",
          opacity: 1,
          visibility: "visible",
          display: "block",
          zIndex: 2147483647,
          isolation: "isolate",
        }}
      >
        <button
          type="button"
          onClick={() => setOrderModalOpen(false)}
          aria-label="Close order options"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid #e5e7eb",
            backgroundColor: "#f9fafb",
            color: "#111827",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            opacity: 1,
            visibility: "visible",
          }}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <h3
          style={{
            fontSize: "22px",
            fontWeight: 800,
            color: "#111827",
            marginBottom: "6px",
            opacity: 1,
            visibility: "visible",
          }}
        >
          Order Online
        </h3>
        <p
          style={{
            fontSize: "14px",
            color: "#6b7280",
            marginBottom: "20px",
            opacity: 1,
            visibility: "visible",
          }}
        >
          Choose your preferred delivery platform below:
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: 1,
            visibility: "visible",
          }}
        >
          <OrderButtons />
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <section
        className="hero-section-9 hero-9 fix hero-ptb image-distortion p-relative z-index-1"
        data-background={HERO_BG}
        style={{
          backgroundImage: `url("${HERO_BG}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container container-9">
          <div className="row">
            <div className="col-xl-7">
              <div className="hero-content">
                <span className="hero-sub wow fadeInUp">
                  <span className="colors">{"Craving Authentic Kacchi?"}</span>
                  {" Khalil Biriyani House"}
                </span>
                <h1 className="wow fadeInUp" data-wow-delay=".3s">
                  {"Royal Biriyani & Kacchi, Delivered Piping Hot."}
                </h1>
                <p className="text wow fadeInUp" data-wow-delay=".5s">
                  {
                    "Experience slow-cooked traditional mutton kacchi, aromatic tehari, and rich shahi delicacies from Khalil Biriyani House—freshly packed and delivered fast to your doorstep."
                  }
                </p>
                <form
                  className="hero-location-form wow fadeInUp"
                  data-wow-delay=".7s"
                  onSubmit={handleOrderSubmit}
                >
                  <div className="location-item">
                    <button type="button" className="location-btn">
                      <i className="fa-solid fa-location-crosshairs" />{" "}
                      <span>{"Locate Me"}</span>
                    </button>
                  </div>
                  <div className="location-item location-input">
                    <i className="fa-solid fa-location-dot" />{" "}
                    <input
                      type="text"
                      placeholder="Enter your delivery area or address..."
                    />
                  </div>
                  <button type="submit" className="search-btn">
                    <i className="fa-solid fa-magnifying-glass" />{" "}
                    <span>{"Order Now"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <img src="/assets/img/home-9/hero-bottom.png" alt="" />
        </div>
      </section>

      {mounted && modalContent
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
}