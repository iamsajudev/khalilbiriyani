"use client";

import { useCallback, useEffect } from "react";
import Script from "next/script";

type SwiperOptions = {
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

type SwiperConstructor = new (
  selector: string,
  options: SwiperOptions,
) => object;

declare global {
  interface Window {
    Swiper?: SwiperConstructor;
  }
}

export default function InnerPageInteractions() {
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

    initialize(".brand-slider-5", {
      spaceBetween: 24,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      breakpoints: {
        1199: { slidesPerView: 6 },
        991: { slidesPerView: 5 },
        767: { slidesPerView: 4 },
        575: { slidesPerView: 3 },
        400: { slidesPerView: 2 },
        0: { slidesPerView: 1 },
      },
    });

    initialize(".galler-slider", {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: false,
      allowTouchMove: false,
      speed: 5000,
      autoplay: { delay: 1, disableOnInteraction: true },
      breakpoints: {
        992: { slidesPerView: 3 },
        768: { slidesPerView: 3 },
        576: { slidesPerView: 2 },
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

    initialize(".testimonial-slider-2", {
      spaceBetween: 30,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: ".array-nexts", prevEl: ".array-prevs" },
    });

    initialize(".testimonial-slider-3", {
      spaceBetween: 30,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: ".array-prev", prevEl: ".array-next" },
      breakpoints: {
        1199: { slidesPerView: 2 },
        991: { slidesPerView: 1 },
        767: { slidesPerView: 1 },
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
      move: (event: MouseEvent) => void;
      leave: () => void;
    }> = [];

    sections.forEach((section) => {
      const reset = () => {
        section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
          target.style.transform = baseTransform;
        });
      };
      const move = (event: MouseEvent) => {
        if (window.innerWidth <= 1399) return;
        if (frame) window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          const bounds = section.getBoundingClientRect();
          const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20;
          const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -20;
          const transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
          section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
            target.style.transform = transform;
          });
        });
      };

      section.addEventListener("mousemove", move);
      section.addEventListener("mouseleave", reset);
      listeners.push({ section, move, leave: reset });
      if (window.innerWidth <= 1399) reset();
    });

    return () => {
      listeners.forEach(({ section, move, leave }) => {
        section.removeEventListener("mousemove", move);
        section.removeEventListener("mouseleave", leave);
      });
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
