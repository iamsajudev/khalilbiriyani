"use client";

import { useCallback, useEffect } from "react";
import Script from "next/script";

export type SwiperOptions = {
  spaceBetween?: number;
  speed?: number;
  loop?: boolean;
  slidesPerView?: number;
  centeredSlides?: boolean;
  allowTouchMove?: boolean;
  effect?: "fade";
  fadeEffect?: { crossFade: boolean };
  autoplay?: { delay: number; disableOnInteraction: boolean };
  navigation?: { nextEl: string; prevEl: string };
  pagination?: { el: string; clickable: boolean };
  breakpoints?: Record<
    number,
    { slidesPerView: number; centeredSlides?: boolean }
  >;
};

type SwiperInstance = object;
type SwiperConstructor = new (
  selector: string,
  options: SwiperOptions,
) => SwiperInstance;

declare global {
  interface Window {
    Swiper?: SwiperConstructor;
  }
}

export default function HomeInteractions() {
  const initializeSliders = useCallback(() => {
    const Swiper = window.Swiper;
    if (!Swiper) {
      throw new Error("Swiper did not load from /assets/js/swiper-bundle.min.js");
    }

    const initialize = (selector: string, options: SwiperOptions) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element || element.dataset.swiperReady) return;

      new Swiper(selector, options);
      element.dataset.swiperReady = "true";
    };

    initialize(".hero-slider", {
      speed: 1000,
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      autoplay: { delay: 4000, disableOnInteraction: false },
      navigation: { nextEl: ".array-next", prevEl: ".array-prev" },
      pagination: { el: ".dot", clickable: true },
    });

    initialize(".shop-category-slider", {
      spaceBetween: 24,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: ".array-next", prevEl: ".array-prev" },
      pagination: { el: ".dot2", clickable: true },
      breakpoints: {
        1599: { slidesPerView: 6 },
        1399: { slidesPerView: 5 },
        1199: { slidesPerView: 4 },
        991: { slidesPerView: 3 },
        767: { slidesPerView: 2.5 },
        575: { slidesPerView: 2 },
        400: { slidesPerView: 1.3 },
        0: { slidesPerView: 1 },
      },
    });

    initialize(".testimonial-slider", {
      spaceBetween: 30,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      pagination: { el: ".dots", clickable: true },
      breakpoints: {
        1199: { slidesPerView: 3 },
        991: { slidesPerView: 2 },
        767: { slidesPerView: 2 },
        575: { slidesPerView: 1 },
        0: { slidesPerView: 1 },
      },
    });
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".wow");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("animated"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("animated");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1 },
    );

    elements.forEach((element) => {
      const delay = element.dataset.wowDelay;
      if (delay) element.style.animationDelay = delay;
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".image-moving");
    const baseTransform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    let frame = 0;
    const listeners: Array<{
      section: HTMLElement;
      onMove: (event: MouseEvent) => void;
      onLeave: () => void;
    }> = [];

    const resetTargets = (section: HTMLElement) => {
      section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
        target.style.transform = baseTransform;
      });
    };

    const onResize = () => {
      if (window.innerWidth <= 1399) sections.forEach(resetTargets);
    };

    sections.forEach((section) => {
      const onMove = (event: MouseEvent) => {
        if (window.innerWidth <= 1399) return;
        if (frame) window.cancelAnimationFrame(frame);

        frame = window.requestAnimationFrame(() => {
          const bounds = section.getBoundingClientRect();
          const x = event.clientX - bounds.left;
          const y = event.clientY - bounds.top;
          const rotateY = (x / bounds.width - 0.5) * 20;
          const rotateX = (y / bounds.height - 0.5) * -20;
          const transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

          section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
            target.style.transform = transform;
          });
        });
      };
      const onLeave = () => {
        if (frame) window.cancelAnimationFrame(frame);
        resetTargets(section);
      };

      section.addEventListener("mousemove", onMove);
      section.addEventListener("mouseleave", onLeave);
      listeners.push({ section, onMove, onLeave });
    });

    onResize();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      listeners.forEach(({ section, onMove, onLeave }) => {
        section.removeEventListener("mousemove", onMove);
        section.removeEventListener("mouseleave", onLeave);
      });
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".bz-gsap-animate-circle");
    if (!elements.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updateRotation = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const viewportHeight = window.innerHeight;
        elements.forEach((element) => {
          element.style.transformOrigin = "50% 50%";
          if (reduceMotion.matches) {
            element.style.transform = "rotate(0deg)";
            return;
          }

          const top = element.getBoundingClientRect().top;
          const progress = Math.max(
            0,
            Math.min(1, (viewportHeight * 0.8 - top) / (viewportHeight * 0.6)),
          );
          element.style.transform = `rotate(${progress * 180}deg)`;
        });
      });
    };

    updateRotation();
    window.addEventListener("scroll", updateRotation, { passive: true });
    window.addEventListener("resize", updateRotation);
    reduceMotion.addEventListener("change", updateRotation);

    return () => {
      window.removeEventListener("scroll", updateRotation);
      window.removeEventListener("resize", updateRotation);
      reduceMotion.removeEventListener("change", updateRotation);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Script
      src="/assets/js/swiper-bundle.min.js"
      strategy="afterInteractive"
      onReady={initializeSliders}
    />
  );
}
