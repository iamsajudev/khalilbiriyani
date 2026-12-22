"use client";

import Link from "next/link";
import { useState } from "react";

type ServiceHourRow = {
  label: string;
  time: string;
  note?: string;
  closed?: boolean;
};

const SERVICE_HOURS: ServiceHourRow[] = [
  { label: "Mon - Wed", time: "8 AM - 1 AM" },
  { label: "Thu (Christmas Eve)", time: "8 AM - 1 AM", note: "Hours might differ" },
  { label: "Fri (Christmas)", time: "8 AM - 1 AM", note: "Hours might differ" },
  { label: "Sat - Sun", time: "8 AM - 1 AM" },
];

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="book-appointment-section-9 section-padding pt-0 fix kbh-booking-section">
      <style jsx>{`
        .kbh-booking-section {
          position: relative;
          overflow: hidden;
        }

        .kbh-booking-inner {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
          z-index: 2;
        }

        .kbh-booking-card {
          background: #ffffff;
          border-radius: 32px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
          overflow: hidden;
          display: flex;
          flex-wrap: wrap;
        }

        /* Left Column: Service Hours */
        .kbh-booking-left {
          width: 36%;
          min-height: 440px;
          position: relative;
          background-color: #161616;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 40px 36px;
          color: #ffffff;
        }

        .kbh-booking-left-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .kbh-booking-left-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.35;
          display: block;
          transition: transform 0.6s ease;
        }

        .kbh-booking-left:hover .kbh-booking-left-bg img {
          transform: scale(1.05);
        }

        .kbh-booking-left-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.92) 0%,
            rgba(0, 0, 0, 0.55) 60%,
            rgba(0, 0, 0, 0.35) 100%
          );
          z-index: 1;
        }

        .kbh-booking-left-content {
          position: relative;
          z-index: 2;
        }

        .kbh-clock-badge {
          width: 52px;
          height: 52px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.22);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          color: #e64103;
          font-size: 22px;
        }

        .kbh-left-title {
          font-size: 28px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 20px;
        }

        .kbh-hours-list {
          list-style: none;
          padding: 0;
          margin: 0 0 28px;
        }

        .kbh-hours-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          font-size: 14px;
        }

        .kbh-hours-day {
          color: #d1d5db;
        }

        .kbh-hours-right {
          text-align: right;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
        }

        .kbh-hours-time {
          color: #ffffff;
          font-weight: 600;
        }

        .kbh-hours-note {
          color: #fbbf24;
          font-size: 12px;
          font-weight: 600;
        }

        .kbh-direction-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #e64103;
          color: #ffffff;
          padding: 12px 24px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }

        .kbh-direction-btn:hover {
          background-color: #c93802;
          color: #ffffff;
          transform: translateY(-2px);
        }

        /* Right Column: Booking Form */
        .kbh-booking-right {
          width: 64%;
          padding: 40px 44px;
          background: #ffffff;
        }

        .kbh-booking-eyebrow {
          display: block;
          color: #e64103;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .kbh-booking-heading {
          font-size: 32px;
          font-weight: 800;
          color: #111827;
          margin: 0 0 28px;
        }

        .kbh-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 24px;
        }

        .kbh-field-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 8px;
        }

        .kbh-input,
        .kbh-select {
          width: 100%;
          padding: 12px 16px;
          font-size: 14px;
          color: #111827;
          background-color: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease,
            background-color 0.2s ease;
        }

        .kbh-input:focus,
        .kbh-select:focus {
          background-color: #ffffff;
          border-color: #e64103;
          box-shadow: 0 0 0 3px rgba(230, 65, 3, 0.12);
        }

        .kbh-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 32px;
          border-radius: 999px;
          border: none;
          background-color: #e64103;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.25s ease, transform 0.25s ease;
        }

        .kbh-submit-btn:hover {
          background-color: #c93802;
          transform: translateY(-2px);
        }

        .kbh-success-box {
          background-color: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #15803d;
          border-radius: 18px;
          padding: 40px 24px;
          text-align: center;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 991px) {
          .kbh-booking-left,
          .kbh-booking-right {
            width: 100%;
          }
          .kbh-booking-left {
            min-height: 340px;
            padding: 32px 24px;
          }
          .kbh-booking-right {
            padding: 32px 24px;
          }
        }

        @media (max-width: 640px) {
          .kbh-form-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .kbh-booking-heading {
            font-size: 26px;
          }
        }
      `}</style>

      <div className="kbh-booking-inner">
        <div className="kbh-booking-card">
          {/* Left Side: Contact & Hours */}
          <div className="kbh-booking-left">
            <div className="kbh-booking-left-bg">
              <img src="/booking-img.webp" alt="Restaurant Interior" />
            </div>
            <div className="kbh-booking-left-overlay" />

            <div className="kbh-booking-left-content">
              <div className="kbh-clock-badge">
                <i className="fa-regular fa-clock" />
              </div>
              <h2 className="kbh-left-title">Service Hours</h2>

              <ul className="kbh-hours-list">
                {SERVICE_HOURS.map((row) => (
                  <li key={row.label} className="kbh-hours-item">
                    <span className="kbh-hours-day">{row.label}</span>
                    <div className="kbh-hours-right">
                      <span className="kbh-hours-time">{row.time}</span>
                      {row.note && (
                        <span className="kbh-hours-note">{row.note}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                target="_blank"
                rel="noreferrer"
                href="https://share.google/S6IPs5evk4Os2BFmf"
                className="kbh-direction-btn text-danger"
              >
                Get Directions
                <i className="fa-regular fa-arrow-up-right ps-1" />
              </Link>
            </div>
          </div>

          {/* Right Side: Booking Form */}
          <div className="kbh-booking-right">
            <div>
              <span className="kbh-booking-eyebrow">Book An Appointment</span>
              <h2 className="kbh-booking-heading">Reserve Your Table</h2>
            </div>

            {submitted ? (
              <div className="kbh-success-box">
                <i
                  className="fa-regular fa-circle-check"
                  style={{
                    fontSize: "44px",
                    marginBottom: "14px",
                    color: "#22c55e",
                  }}
                />
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    margin: "0 0 8px",
                  }}
                >
                  Booking Received!
                </h3>
                <p style={{ margin: 0 }}>
                  We will contact you shortly to confirm your reservation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="kbh-form-grid">
                  <div>
                    <label htmlFor="name" className="kbh-field-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Enter Your Name..."
                      className="kbh-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="kbh-field-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="Enter Your Number..."
                      className="kbh-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="kbh-field-label">
                      Service Type
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="kbh-select"
                      defaultValue="dine-in"
                    >
                      <option value="dine-in">Dine In</option>
                      <option value="takeaway">Takeaway</option>
                      <option value="catering">Catering</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="category" className="kbh-field-label">
                      Food Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="kbh-select"
                      defaultValue="biryani"
                    >
                      <option value="biryani">Biryani & Rice</option>
                      <option value="curry">Curry & Rezala</option>
                      <option value="tandoori">Kebab & Tandoori</option>
                      <option value="desserts">Desserts & Drinks</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="kbh-field-label">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      className="kbh-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="kbh-field-label">
                      Address / Special Request
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      placeholder="Enter your address..."
                      className="kbh-input"
                    />
                  </div>
                </div>

                <button type="submit" className="kbh-submit-btn">
                  Book Now
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}