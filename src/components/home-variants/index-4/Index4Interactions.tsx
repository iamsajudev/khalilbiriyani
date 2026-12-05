"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SwiperOptions } from "@/components/home/HomeInteractions";

type SplitTextInstance = {
  chars: Element[];
  revert: () => void;
};

type SplitTextConstructor = new (
  element: Element,
  options: { type: string; wordsClass?: string; linesClass?: string },
) => SplitTextInstance;

type GsapApi = {
  registerPlugin: (...plugins: unknown[]) => void;
  config: (options: { nullTargetWarn: boolean }) => void;
  set: (targets: Element[], options: Record<string, unknown>) => void;
  to: (targets: Element[], options: Record<string, unknown>) => object;
};

type ScrollSmootherApi = {
  create: (options: {
    wrapper: string;
    content: string;
    smooth: number;
    effects: boolean;
    smoothTouch: number;
    normalizeScroll: boolean;
    ignoreMobileResize: boolean;
  }) => { kill?: () => void };
};

declare global {
  type JQuerySelection = {
    meanmenu?: (options: {
      meanMenuContainer: string;
      meanScreenWidth: string;
      meanExpand: string[];
    }) => void;
    niceSelect?: () => void;
  };

  interface Window {
    jQuery?: (selector: string | Element) => JQuerySelection;
    gsap?: GsapApi;
    ScrollTrigger?: object;
    ScrollSmoother?: ScrollSmootherApi;
    SplitText?: SplitTextConstructor;
  }
}

export default function Index4Interactions() {
  const [jqueryReady, setJqueryReady] = useState(false);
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

    initialize(".hero-slider", {
      speed: 1000,
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      autoplay: { delay: 4000, disableOnInteraction: false },
      navigation: { nextEl: ".array-next", prevEl: ".array-prev" },
      pagination: { el: ".dot", clickable: true },
    });

    initialize(".testimonial-slider-4", {
      spaceBetween: 30,
      speed: 1300,
      centeredSlides: true,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      breakpoints: {
        1199: { slidesPerView: 3 },
        991: { slidesPerView: 2 },
        767: { slidesPerView: 2, centeredSlides: false },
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

  const initializeMeanMenu = useCallback(() => {
    const menu = document.querySelector<HTMLElement>("#mobile-menu");
    if (!menu || menu.dataset.meanmenuReady || !window.jQuery) return;

    window
      .jQuery("#mobile-menu")
      .meanmenu?.({
        meanMenuContainer: ".mobile-menu",
        meanScreenWidth: "1199",
        meanExpand: ['<i class="far fa-plus"></i>'],
      });
    menu.dataset.meanmenuReady = "true";
  }, []);

  const initializeNiceSelect = useCallback(() => {
    document
      .querySelectorAll<HTMLSelectElement>(".single-select")
      .forEach((select) => {
        if (select.dataset.niceSelectReady || !window.jQuery) return;
        window.jQuery(select).niceSelect?.();
        select.dataset.niceSelectReady = "true";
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
    const splits: SplitTextInstance[] = [];

    document.querySelectorAll<HTMLElement>(".tz-sub-tilte").forEach((element) => {
      const split = new SplitText(element, {
        type: "lines,words,chars",
        linesClass: "split-line",
      });
      splits.push(split);

      if (element.classList.contains("tz-sub-anim")) {
        gsap.set(split.chars, { opacity: 0, x: 7 });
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

    document.querySelectorAll<HTMLElement>(".tz-itm-title").forEach((element) => {
      const split = new SplitText(element, {
        type: "lines,words,chars",
        linesClass: "split-line",
      });
      splits.push(split);

      if (element.classList.contains("tz-itm-anim")) {
        gsap.set(split.chars, { opacity: 0.3, x: -7 });
      }

      gsap.to(split.chars, {
        scrollTrigger: {
          trigger: element,
          start: "top 92%",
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
    const preloader = document.querySelector<HTMLElement>(".preloader");
    const preloaderTimer = window.setTimeout(() => {
      if (preloader) preloader.style.display = "none";
    }, 1000);

    const wowElements = document.querySelectorAll<HTMLElement>(".wow");
    let observer: IntersectionObserver | undefined;
    if (!("IntersectionObserver" in window)) {
      wowElements.forEach((element) => element.classList.add("animated"));
    } else {
      observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("animated");
            currentObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.1 },
      );

      wowElements.forEach((element) => {
        const delay = element.dataset.wowDelay;
        if (delay) element.style.animationDelay = delay;
        observer?.observe(element);
      });
    }

    const offcanvas = document.querySelector<HTMLElement>(".offcanvas__info");
    const overlay = document.querySelector<HTMLElement>(".offcanvas__overlay");
    const openPanel = () => {
      offcanvas?.classList.add("info-open");
      overlay?.classList.add("overlay-open");
    };
    const closePanel = () => {
      offcanvas?.classList.remove("info-open");
      overlay?.classList.remove("overlay-open");
    };
    const toggleButtons = document.querySelectorAll(".sidebar__toggle");
    const closeButtons = document.querySelectorAll(".offcanvas__close");
    toggleButtons.forEach((button) => button.addEventListener("click", openPanel));
    closeButtons.forEach((button) => button.addEventListener("click", closePanel));
    overlay?.addEventListener("click", closePanel);

    const backToTop = document.querySelector<HTMLElement>("#back-top");
    const updatePageControls = () => {
      document
        .querySelector<HTMLElement>("#header-sticky")
        ?.classList.toggle("sticky", window.scrollY > 250);
      backToTop?.classList.toggle(
        "show",
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 10,
      );
    };
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    backToTop?.addEventListener("click", scrollToTop);
    window.addEventListener("scroll", updatePageControls, { passive: true });
    updatePageControls();

    return () => {
      window.clearTimeout(preloaderTimer);
      animationCleanup.current?.();
      animationCleanup.current = null;
      observer?.disconnect();
      toggleButtons.forEach((button) =>
        button.removeEventListener("click", openPanel),
      );
      closeButtons.forEach((button) =>
        button.removeEventListener("click", closePanel),
      );
      overlay?.removeEventListener("click", closePanel);
      backToTop?.removeEventListener("click", scrollToTop);
      window.removeEventListener("scroll", updatePageControls);
    }
  }, []);

  return (
    <>
      <Script
        src="/assets/js/jquery-3.7.1.min.js"
        strategy="afterInteractive"
        onReady={() => setJqueryReady(true)}
      />
      {jqueryReady && (
        <>
          <Script
            src="/assets/js/jquery.meanmenu.min.js"
            strategy="afterInteractive"
            onReady={initializeMeanMenu}
          />
          <Script
            src="/assets/js/jquery.nice-select.min.js"
            strategy="afterInteractive"
            onReady={initializeNiceSelect}
          />
        </>
      )}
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
