"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Countdown = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

function getCountdown(target: number): { target: number; time: Countdown } {
  const now = Date.now();
  if (target <= now) target = now + 24 * 60 * 60 * 1000;

  const remaining = target - now;
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);
  const pad = (value: number) => value.toString().padStart(2, "0");

  return {
    target,
    time: {
      days: pad(days),
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds),
    },
  };
}

function CountdownTimer() {
  const [countdown, setCountdown] = useState<Countdown>({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    let targetDate = new Date("2026-12-29 00:00:00").getTime();

    const updateCountdown = () => {
      const result = getCountdown(targetDate);
      targetDate = result.target;
      setCountdown(result.time);
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="coming-soon-time wow fadeInUp" data-wow-delay=".3s">
      <div className="timer-content">
        <h2>{countdown.days}</h2>
        <span>Days</span>
      </div>
      <div className="timer-dot">
        <span />
        <span />
      </div>
      <div className="timer-content style-2">
        <h2>{countdown.hours}</h2>
        <span>Hours</span>
      </div>
      <div className="timer-dot">
        <span />
        <span />
      </div>
      <div className="timer-content style-2">
        <h2>{countdown.minutes}</h2>
        <span>Minutes</span>
      </div>
      <div className="timer-dot">
        <span />
        <span />
      </div>
      <div className="timer-content style-2">
        <h2>{countdown.seconds}</h2>
        <span>Seconds</span>
      </div>
    </div>
  );
}

export default function ComboOfferSection() {
  return (
    <section
      className="comboo-banner-section image-moving section-padding bg-cover"
      style={{ backgroundImage: "url('/assets/img/home-1/comboo-banner.jpg')" }}
    >
      <div className="burger-shape">
        <img
          src="/assets/img/home-1/burger2.png"
          alt="img"
          className="tilt_scale"
        />
      </div>
      <div className="pizza-shape">
        <img
          src="/assets/img/home-1/pizza-image2.png"
          alt="img"
          className="tilt_scale"
        />
      </div>
      <div className="line-image">
        <img src="/assets/img/home-1/line-2.png" alt="img" />
      </div>
      <div className="left-shape">
        <img src="/assets/img/home-1/left-shape.png" alt="img" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/home-1/right-shape.png" alt="img" />
      </div>
      <div className="container">
        <div className="content">
          <div className="section-title text-center mb-0">
            <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
              Special Combo Offer
            </span>
            <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim text-white">
              The Best Quality for <br /> Combo Burger
            </h2>
            <div className="sec-line mt-3 mb-4">
              <img src="/assets/img/home-1/sec-line2.png" alt="img" />
            </div>
            <p className="text text-white">
              KhalilBiriyani serves freshly prepared biryani and signature dishes made with quality ingredients.
            </p>
          </div>
          <CountdownTimer />
          <Link
            href="/shop-details"
            className="theme-btn small-btn wow fadeInUp"
            data-wow-delay=".5s"
          >
            Order Now <i className="fa-solid fa-basket-shopping" />
          </Link>
        </div>
      </div>
    </section>
  );
}
