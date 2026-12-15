"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

type Countdown = {
  day: string;
  hour: string;
  min: string;
  sec: string;
};

const initialCountdown = { day: "00", hour: "00", min: "00", sec: "00" };

export default function ComingSoonContent() {
  const [countdown, setCountdown] = useState<Countdown>(initialCountdown);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let targetDate = new Date("2026-12-29 00:00:00").getTime();

    const updateCountdown = () => {
      const currentDate = Date.now();
      let remainingTime = targetDate - currentDate;

      if (remainingTime <= 0) {
        targetDate = currentDate + 24 * 60 * 60 * 1000;
        remainingTime = targetDate - currentDate;
      }

      const values = {
        day: Math.floor(remainingTime / (1000 * 60 * 60 * 24)),
        hour: Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        min: Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60)),
        sec: Math.floor((remainingTime % (1000 * 60)) / 1000),
      };

      setCountdown({
        day: values.day.toString().padStart(2, "0"),
        hour: values.hour.toString().padStart(2, "0"),
        min: values.min.toString().padStart(2, "0"),
        sec: values.sec.toString().padStart(2, "0"),
      });
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <section className="coming-soon-section">
          <div className="container">
            <div className="coming-soon-main-area">
              <div className="content">
                <h2 className="title">Coming Soon!</h2>
                <p className="text">
                  We’re working hard to bring you something amazing. Stay tuned
                  and get ready for a fresh experience launching soon.
                </p>
              </div>
              <div className="coming-soon-time">
                <div className="timer-content">
                  <h2 id="day">{countdown.day}</h2>
                  <span>Days</span>
                </div>
                <div className="timer-content style-2">
                  <h2 id="hour">{countdown.hour}</h2>
                  <span>Hours</span>
                </div>
                <div className="timer-content style-2">
                  <h2 id="min">{countdown.min}</h2>
                  <span>Minutes</span>
                </div>
                <div className="timer-content style-2">
                  <h2 id="sec">{countdown.sec}</h2>
                  <span>Seconds</span>
                </div>
              </div>
              <div className="search-widget">
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    placeholder="Enter your email..."
                    aria-label="Email address"
                    required
                  />
                  <button type="submit">Notify Me</button>
                </form>
                {submitted && (
                  <p role="status">Email notifications are not connected yet.</p>
                )}
                <div className="social-icon d-flex align-items-center">
                  <Link href="#" aria-label="Facebook" onClick={(event) => event.preventDefault()}>
                    <i className="fab fa-facebook-f" />
                  </Link>
                  <Link href="#" aria-label="Twitter" onClick={(event) => event.preventDefault()}>
                    <i className="fab fa-twitter" />
                  </Link>
                  <Link href="#" aria-label="Dribbble" onClick={(event) => event.preventDefault()}>
                    <i className="fa-regular fa-basketball" />
                  </Link>
                  <Link href="#" aria-label="Instagram" onClick={(event) => event.preventDefault()}>
                    <i className="fa-brands fa-instagram" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
