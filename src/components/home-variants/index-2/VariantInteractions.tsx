"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import type { SwiperOptions } from "@/components/home/HomeInteractions";

type VariantSwiperOptions = SwiperOptions & {
  direction?: "horizontal" | "vertical";
};

export default function VariantInteractions() {
  const [gsapReady, setGsapReady] = useState(false);
  const [scrollTriggerReady, setScrollTriggerReady] = useState(false);
  const [scrollSmootherReady, setScrollSmootherReady] = useState(false);
  const animationCleanup = useRef<(() => void) | null>(null);

  const initializeSliders = useCallback(() => {
    const Swiper = window.Swiper;
    if (!Swiper) return;

    const initialize = (selector: string, options: VariantSwiperOptions) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element || element.dataset.swiperReady) return;
      new Swiper(selector, options);
      element.dataset.swiperReady = "true";
    };

    initialize(".head-top-slider", {
      direction: "vertical",
      spaceBetween: 24,
      speed: 1300,
      loop: true,
      autoplay: { delay: 1000, disableOnInteraction: false },
      navigation: { nextEl: ".array-next", prevEl: ".array-prev" },
    });

    initialize(".shop-category-slider-2", {
      spaceBetween: 24,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: ".array-next", prevEl: ".array-prev" },
      pagination: { el: ".dot2", clickable: true },
      breakpoints: {
        1199: { slidesPerView: 4 },
        991: { slidesPerView: 3 },
        767: { slidesPerView: 2.5 },
        575: { slidesPerView: 1.4 },
        400: { slidesPerView: 1 },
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
      navigation: {
        prevEl: ".tp-testimonial-prev",
        nextEl: ".tp-testimonial-next",
      },
    });

    initialize(".testimonial-slider-2", {
      spaceBetween: 30,
      speed: 1300,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: ".array-nexts", prevEl: ".array-prevs" },
    });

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
  }, []);

  const initializeAnimations = useCallback(() => {
    const { gsap, ScrollTrigger, ScrollSmoother, SplitText } = window;
    if (!gsap || !ScrollTrigger || !ScrollSmoother || !SplitText) return;

    animationCleanup.current?.();
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
    gsap.config({ nullTargetWarn: false });

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 2,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: false,
      ignoreMobileResize: true,
    });
    const splits: Array<{ revert: () => void }> = [];

    document.querySelectorAll<HTMLElement>(".tz-sub-tilte, .tz-itm-title").forEach((element) => {
      const split = new SplitText(element, {
        type: "lines,words,chars",
        linesClass: "split-line",
      });
      splits.push(split);

      if (element.classList.contains("tz-sub-anim")) {
        gsap.set(split.chars, { opacity: 0, x: 7 });
      } else if (element.classList.contains("tz-itm-anim")) {
        gsap.set(split.chars, { opacity: 0.3, x: -7 });
      }

      gsap.to(split.chars, {
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          end: "top 60%",
          scrub: 1,
        },
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.2,
      });
    });

    document.querySelectorAll<HTMLElement>(".tz-split-1").forEach((element) => {
      splits.push(new SplitText(element, { type: "words", wordsClass: "split-line" }));
    });

    animationCleanup.current = () => {
      splits.forEach((split) => split.revert());
      smoother.kill?.();
    };
  }, []);

  useEffect(() => {
    document.querySelector(".preloader")?.remove();

    const observers: IntersectionObserver[] = [];
    const hasObserver = "IntersectionObserver" in window;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const revealElements = document.querySelectorAll<HTMLElement>(".wow");
    if (hasObserver) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("animated");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1 },
      );
      observers.push(revealObserver);
      revealElements.forEach((element) => {
        const delay = element.dataset.wowDelay;
        if (delay) element.style.animationDelay = delay;
        revealObserver.observe(element);
      });
    } else {
      revealElements.forEach((element) => element.classList.add("animated"));
    }

    const animatedTitles = new Set(
      document.querySelectorAll<HTMLElement>(".tz-sub-anim, .tz-itm-anim, .split-title"),
    );
    if (hasObserver && !reducedMotion.matches) {
      const titleObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const title = entry.target as HTMLElement;
            title.animate(
              [
                { opacity: 0, transform: "translateY(18px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 800, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" },
            );
            observer.unobserve(title);
          });
        },
        { threshold: 0.2 },
      );
      observers.push(titleObserver);
      animatedTitles.forEach((title) => titleObserver.observe(title));
    }

    const animateCounter = (element: HTMLElement) => {
      const target = Number(element.textContent?.replace(/,/g, ""));
      if (!Number.isFinite(target)) return;
      if (reducedMotion.matches) {
        element.textContent = String(target);
        return;
      }

      const startedAt = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - startedAt) / 4000, 1);
        element.textContent = String(Math.floor(target * progress));
        if (progress < 1) window.requestAnimationFrame(animate);
      };
      window.requestAnimationFrame(animate);
    };
    const counters = document.querySelectorAll<HTMLElement>(".count");
    if (hasObserver) {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.2 },
      );
      observers.push(counterObserver);
      counters.forEach((counter) => counterObserver.observe(counter));
    } else {
      counters.forEach(animateCounter);
    }

    const offcanvas = document.querySelector<HTMLElement>(".offcanvas__info");
    const overlay = document.querySelector<HTMLElement>(".offcanvas__overlay");
    const openButton = document.querySelector<HTMLElement>(".sidebar__toggle");
    const closeButton = document.querySelector<HTMLElement>(".offcanvas__close");
    const openMenu = () => {
      offcanvas?.classList.add("info-open");
      overlay?.classList.add("overlay-open");
    };
    const closeMenu = () => {
      offcanvas?.classList.remove("info-open");
      overlay?.classList.remove("overlay-open");
    };
    openButton?.addEventListener("click", openMenu);
    closeButton?.addEventListener("click", closeMenu);
    overlay?.addEventListener("click", closeMenu);

    const backToTop = document.querySelector<HTMLButtonElement>("#back-top");
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    const updateBackToTop = () => {
      const nearBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
      backToTop?.classList.toggle("show", nearBottom);
    };
    backToTop?.addEventListener("click", scrollToTop);
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });

    const forms = document.querySelectorAll<HTMLFormElement>(".page-wrapper form");
    const preventSubmit = (event: Event) => event.preventDefault();
    forms.forEach((form) => form.addEventListener("submit", preventSubmit));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);

    const movingSections = document.querySelectorAll<HTMLElement>(".image-moving");
    const listeners: Array<{
      section: HTMLElement;
      move: (event: MouseEvent) => void;
      reset: () => void;
    }> = [];
    movingSections.forEach((section) => {
      const reset = () => {
        section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((image) => {
          image.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        });
      };
      const move = (event: MouseEvent) => {
        if (window.innerWidth <= 1399) return;
        const bounds = section.getBoundingClientRect();
        const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20;
        const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -20;
        const transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((image) => {
          image.style.transform = transform;
        });
      };
      section.addEventListener("mousemove", move);
      section.addEventListener("mouseleave", reset);
      listeners.push({ section, move, reset });
      if (window.innerWidth <= 1399) reset();
    });

    const rotatingShapes = document.querySelectorAll<HTMLElement>(".bz-gsap-animate-circle");
    let rotationFrame = 0;
    const updateRotation = () => {
      if (rotationFrame) return;
      rotationFrame = window.requestAnimationFrame(() => {
        rotationFrame = 0;
        rotatingShapes.forEach((shape) => {
          shape.style.transformOrigin = "50% 50%";
          if (reducedMotion.matches) {
            shape.style.transform = "rotate(0deg)";
            return;
          }
          const top = shape.getBoundingClientRect().top;
          const start = window.innerHeight * 0.8;
          const end = window.innerHeight * 0.2;
          const progress = Math.max(0, Math.min(1, (start - top) / (start - end)));
          shape.style.transform = `rotate(${progress * 180}deg)`;
        });
      });
    };
    updateRotation();
    window.addEventListener("scroll", updateRotation, { passive: true });
    window.addEventListener("resize", updateRotation);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      animationCleanup.current?.();
      animationCleanup.current = null;
      openButton?.removeEventListener("click", openMenu);
      closeButton?.removeEventListener("click", closeMenu);
      overlay?.removeEventListener("click", closeMenu);
      backToTop?.removeEventListener("click", scrollToTop);
      window.removeEventListener("scroll", updateBackToTop);
      forms.forEach((form) => form.removeEventListener("submit", preventSubmit));
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", updateRotation);
      window.removeEventListener("resize", updateRotation);
      if (rotationFrame) window.cancelAnimationFrame(rotationFrame);
      listeners.forEach(({ section, move, reset }) => {
        section.removeEventListener("mousemove", move);
        section.removeEventListener("mouseleave", reset);
      });
    };
  }, []);

  return (
    <>
      <Script
        src="/assets/js/gsap.min.js"
        strategy="afterInteractive"
        onReady={() => setGsapReady(true)}
      />
      {gsapReady && (
        <Script
          src="/assets/js/ScrollTrigger.min.js"
          strategy="afterInteractive"
          onReady={() => setScrollTriggerReady(true)}
        />
      )}
      {scrollTriggerReady && (
        <Script
          src="/assets/js/ScrollSmoother.min.js"
          strategy="afterInteractive"
          onReady={() => setScrollSmootherReady(true)}
        />
      )}
      {scrollSmootherReady && (
        <Script
          src="/assets/js/SplitText.min.js"
          strategy="afterInteractive"
          onReady={initializeAnimations}
        />
      )}
      <Script
        src="/assets/js/swiper-bundle.min.js"
        strategy="afterInteractive"
        onReady={initializeSliders}
      />
    </>
  );
}
