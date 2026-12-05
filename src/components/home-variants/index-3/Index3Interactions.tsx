"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import type { SwiperOptions } from "@/components/home/HomeInteractions";

export default function Index3Interactions() {
  const [gsapReady, setGsapReady] = useState(false);
  const [scrollTriggerReady, setScrollTriggerReady] = useState(false);
  const [scrollSmootherReady, setScrollSmootherReady] = useState(false);
  const animationCleanup = useRef<(() => void) | null>(null);

  const initializeSliders = useCallback(() => {
    const Swiper = window.Swiper;
    if (!Swiper) return;

    const initialize = (selector: string, options: SwiperOptions) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element || element.dataset.swiperReady) return;

      new Swiper(selector, options);
      element.dataset.swiperReady = "true";
    };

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
    const timerElements = {
      days: document.getElementById("day"),
      hours: document.getElementById("hour"),
      minutes: document.getElementById("min"),
      seconds: document.getElementById("sec"),
    };

    let targetTime = new Date("2026-12-29T00:00:00").getTime();
    const updateCountdown = () => {
      const now = Date.now();
      let remaining = targetTime - now;
      if (remaining <= 0) {
        targetTime = now + 24 * 60 * 60 * 1000;
        remaining = targetTime - now;
      }

      const days = Math.floor(remaining / 86_400_000);
      const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
      const minutes = Math.floor((remaining % 3_600_000) / 60_000);
      const seconds = Math.floor((remaining % 60_000) / 1_000);
      if (timerElements.days) timerElements.days.textContent = String(days).padStart(2, "0");
      if (timerElements.hours) timerElements.hours.textContent = String(hours).padStart(2, "0");
      if (timerElements.minutes) timerElements.minutes.textContent = String(minutes).padStart(2, "0");
      if (timerElements.seconds) timerElements.seconds.textContent = String(seconds).padStart(2, "0");
    };

    updateCountdown();
    const countdownInterval = window.setInterval(updateCountdown, 1000);
    let preloaderRemovalTimeout = 0;
    const preloaderTimeout = window.setTimeout(() => {
      const preloader = document.querySelector<HTMLElement>(".preloader");
      if (!preloader) return;
      preloader.style.transition = "opacity 600ms ease";
      preloader.style.opacity = "0";
      preloaderRemovalTimeout = window.setTimeout(() => preloader.remove(), 600);
    }, 350);

    const forms = document.querySelectorAll<HTMLFormElement>(
      ".header-3 form, .offcanvas__info form, .contact-form-box, .footer-section.style-3 form",
    );
    const onFormSubmit = (event: Event) => event.preventDefault();
    forms.forEach((form) => form.addEventListener("submit", onFormSubmit));

    const offcanvas = document.querySelector<HTMLElement>(".offcanvas__info");
    const overlay = document.querySelector<HTMLElement>(".offcanvas__overlay");
    const mobileMenu = document.querySelector<HTMLElement>(".offcanvas__content .mobile-menu");
    const desktopMenu = document.querySelector<HTMLUListElement>("#mobile-menu > ul");
    if (mobileMenu && desktopMenu && !mobileMenu.firstElementChild) {
      const mobileMenuList = desktopMenu.cloneNode(true) as HTMLUListElement;
      mobileMenuList.querySelector(".menu-thumb")?.remove();
      mobileMenu.append(mobileMenuList);
    }
    const onMobileMenuClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a");
      const parent = link?.parentElement;
      const submenu = parent?.querySelector<HTMLElement>(":scope > .submenu");
      if (!link || !submenu || link.getAttribute("href") !== "#") return;
      event.preventDefault();
      submenu.style.display = submenu.style.display === "block" ? "none" : "block";
    };
    mobileMenu?.addEventListener("click", onMobileMenuClick);
    const setOffcanvasOpen = (open: boolean) => {
      offcanvas?.classList.toggle("info-open", open);
      overlay?.classList.toggle("overlay-open", open);
      document.querySelectorAll(".sidebar-sticky-item").forEach((item) => {
        item.classList.toggle("active", !open);
      });
    };
    const toggleButton = document.querySelector(".sidebar__toggle");
    const closeButton = document.querySelector(".offcanvas__close");
    const openOffcanvas = () => setOffcanvasOpen(true);
    const closeOffcanvas = () => setOffcanvasOpen(false);
    toggleButton?.addEventListener("click", openOffcanvas);
    closeButton?.addEventListener("click", closeOffcanvas);
    overlay?.addEventListener("click", closeOffcanvas);

    const backTop = document.getElementById("back-top");
    const updateScrollControls = () => {
      const header = document.getElementById("header-sticky");
      header?.classList.toggle("sticky", window.scrollY > 250);
      const documentHeight = document.documentElement.scrollHeight;
      backTop?.classList.toggle(
        "show",
        window.scrollY + window.innerHeight >= documentHeight - 10,
      );
    };
    const onBackTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    backTop?.addEventListener("click", onBackTop);
    window.addEventListener("scroll", updateScrollControls, { passive: true });
    updateScrollControls();

    const outerCursor = document.querySelector<HTMLElement>(".cursor-outer");
    const innerCursor = document.querySelector<HTMLElement>(".cursor-inner");
    const onMouseMove = (event: MouseEvent) => {
      const transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      if (outerCursor) outerCursor.style.transform = transform;
      if (innerCursor) innerCursor.style.transform = transform;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const observed = document.querySelectorAll<HTMLElement>(".wow, .circle-progress, .count");
    const animationFrames = new Set<number>();
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          if (element.classList.contains("wow")) {
            if (element.dataset.wowDelay) {
              element.style.animationDelay = element.dataset.wowDelay;
            }
            element.classList.add("animated");
          }
          if (element.classList.contains("count")) {
            const end = Number.parseInt(element.textContent ?? "0", 10) || 0;
            const startTime = performance.now();
            const animateCount = (time: number) => {
              const progress = Math.min((time - startTime) / 4000, 1);
              element.textContent = String(Math.floor(end * progress));
              if (progress < 1) {
                animationFrames.add(window.requestAnimationFrame(animateCount));
              } else {
                element.textContent = String(end);
              }
            };
            animationFrames.add(window.requestAnimationFrame(animateCount));
          }
          if (element.classList.contains("circle-progress")) {
            const percent = Math.max(
              0,
              Math.min(100, Number.parseInt(element.dataset.percent ?? "0", 10) || 0),
            );
            const progressCircle = element.querySelector<SVGCircleElement>(".progress");
            const value = element.querySelector<HTMLElement>(".value");
            const radius = progressCircle?.r.baseVal.value ?? 54;
            const circumference = 2 * Math.PI * radius;
            if (progressCircle && value) {
              progressCircle.style.strokeDasharray = String(circumference);
              progressCircle.style.strokeDashoffset = String(circumference);
              progressCircle.getBoundingClientRect();
              progressCircle.style.transition = "stroke-dashoffset 1.2s ease";
              progressCircle.style.strokeDashoffset = String(
                circumference * (1 - percent / 100),
              );
              const started = performance.now();
              const animatePercent = (time: number) => {
                const current = Math.min(percent, Math.floor(((time - started) / 1200) * percent));
                value.textContent = `${current}%`;
                if (current < percent) {
                  animationFrames.add(window.requestAnimationFrame(animatePercent));
                } else {
                  element.classList.add("animated");
                }
              };
              animationFrames.add(window.requestAnimationFrame(animatePercent));
            }
          }
          currentObserver.unobserve(element);
        });
      },
      { threshold: 0.1 },
    );
    observed.forEach((element) => observer.observe(element));

    const movingSections = document.querySelectorAll<HTMLElement>(".image-moving");
    let tiltFrame = 0;
    const resetTilt = (section: HTMLElement) => {
      section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
        target.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
      });
    };
    const tiltListeners: Array<{
      section: HTMLElement;
      move: (event: MouseEvent) => void;
      leave: () => void;
    }> = [];
    movingSections.forEach((section) => {
      const move = (event: MouseEvent) => {
        if (window.innerWidth <= 1399) return;
        if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
        tiltFrame = window.requestAnimationFrame(() => {
          const bounds = section.getBoundingClientRect();
          const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20;
          const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -20;
          const transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
          section.querySelectorAll<HTMLElement>(".tilt_scale").forEach((target) => {
            target.style.transform = transform;
          });
        });
      };
      const leave = () => {
        if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
        resetTilt(section);
      };
      section.addEventListener("mousemove", move);
      section.addEventListener("mouseleave", leave);
      tiltListeners.push({ section, move, leave });
    });

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(preloaderTimeout);
      window.clearTimeout(preloaderRemovalTimeout);
      animationCleanup.current?.();
      animationCleanup.current = null;
      forms.forEach((form) => form.removeEventListener("submit", onFormSubmit));
      mobileMenu?.removeEventListener("click", onMobileMenuClick);
      toggleButton?.removeEventListener("click", openOffcanvas);
      closeButton?.removeEventListener("click", closeOffcanvas);
      overlay?.removeEventListener("click", closeOffcanvas);
      backTop?.removeEventListener("click", onBackTop);
      window.removeEventListener("scroll", updateScrollControls);
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
      animationFrames.forEach((frame) => window.cancelAnimationFrame(frame));
      tiltListeners.forEach(({ section, move, leave }) => {
        section.removeEventListener("mousemove", move);
        section.removeEventListener("mouseleave", leave);
      });
      if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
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
