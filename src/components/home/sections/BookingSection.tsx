"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { SiteInformationResponse } from "@/lib/siteinformation";

type SiteSettings = SiteInformationResponse["settings"];

type BusinessHourDay = {
  start?: string | null;
  end?: string | null;
  closed?: string | number | boolean | null;
};

type GroupedHourRow = {
  label: string;
  time: string;
  closed: boolean;
};

const SITE_INFO_ENDPOINT =
  "https://admin.khalilbiryanijamaica.com/api/v1/site-information";

const DAY_ORDER = [
  { key: "saturday", short: "Sat", full: "Saturday" },
  { key: "sunday", short: "Sun", full: "Sunday" },
  { key: "monday", short: "Mon", full: "Monday" },
  { key: "tuesday", short: "Tue", full: "Tuesday" },
  { key: "wednesday", short: "Wed", full: "Wednesday" },
  { key: "thursday", short: "Thu", full: "Thursday" },
  { key: "friday", short: "Fri", full: "Friday" },
] as const;

const FALLBACK_HOURS: GroupedHourRow[] = [
  { label: "Sat - Thu", time: "09:30 AM - 08:30 PM", closed: false },
  { label: "Friday", time: "02:30 PM - 07:00 PM", closed: false },
];

function isClosedFlag(value: BusinessHourDay["closed"]): boolean {
  return value === "1" || value === 1 || value === true;
}

function formatTime12h(raw?: string | null): string {
  if (!raw) return "";
  const [hStr, mStr = "00"] = raw.split(":");
  const hour = Number(hStr);
  const minute = Number(mStr);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return raw;

  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
}

function extractBusinessHours(
  settings?: SiteSettings | null,
): Record<string, BusinessHourDay> | undefined {
  if (!settings || typeof settings !== "object") return undefined;

  const raw = settings as Record<string, unknown>;
  const direct = raw.business_hours;
  if (direct && typeof direct === "object") {
    return direct as Record<string, BusinessHourDay>;
  }

  const nestedData = raw.data;
  if (nestedData && typeof nestedData === "object") {
    const nestedHours = (nestedData as Record<string, unknown>).business_hours;
    if (nestedHours && typeof nestedHours === "object") {
      return nestedHours as Record<string, BusinessHourDay>;
    }
  }

  return undefined;
}

function buildServiceHours(
  businessHours?: Record<string, BusinessHourDay> | null,
): GroupedHourRow[] {
  if (!businessHours || typeof businessHours !== "object") {
    return FALLBACK_HOURS;
  }

  const normalized = DAY_ORDER.map((day) => {
    const entry = businessHours[day.key];
    if (!entry) {
      return { ...day, closed: true, time: "Hours Might Differ", signature: "closed" };
    }
    const closed = isClosedFlag(entry.closed);
    const start = formatTime12h(entry.start);
    const end = formatTime12h(entry.end);
    const time = closed || !start || !end ? "Hours Might Differ" : `${start} - ${end}`;
    return {
      ...day,
      closed,
      time,
      signature: closed ? "closed" : `${entry.start ?? ""}|${entry.end ?? ""}`,
    };
  });

  const hasAnyEntry = DAY_ORDER.some((d) => Boolean(businessHours[d.key]));
  if (!hasAnyEntry) return FALLBACK_HOURS;

  const groups: {
    startIdx: number;
    endIdx: number;
    time: string;
    closed: boolean;
    signature: string;
  }[] = [];

  for (let i = 0; i < normalized.length; i += 1) {
    const current = normalized[i];
    const prev = groups[groups.length - 1];
    if (prev && prev.signature === current.signature && prev.endIdx === i - 1) {
      prev.endIdx = i;
    } else {
      groups.push({
        startIdx: i,
        endIdx: i,
        time: current.time,
        closed: current.closed,
        signature: current.signature,
      });
    }
  }

  return groups.map((g) => {
    const startDay = normalized[g.startIdx];
    const endDay = normalized[g.endIdx];
    const label =
      g.startIdx === g.endIdx
        ? startDay.full
        : `${startDay.short} - ${endDay.short}`;

    return {
      label,
      time: g.time,
      closed: g.closed,
    };
  });
}

export default function BookingSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [fetchedHours, setFetchedHours] = useState<
    Record<string, BusinessHourDay> | undefined
  >(undefined);

  const propHours = useMemo(() => extractBusinessHours(settings), [settings]);

  useEffect(() => {
    if (propHours) return;
    let active = true;

    fetch(SITE_INFO_ENDPOINT, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: unknown) => {
        if (!active || !payload || typeof payload !== "object") return;
        const record = payload as Record<string, unknown>;
        const candidateSettings = (record.settings ??
          (record.data && typeof record.data === "object"
            ? (record.data as Record<string, unknown>).settings
            : null)) as SiteSettings | null;

        const hours = extractBusinessHours(candidateSettings);
        if (hours) {
          setFetchedHours(hours);
        }
      })
      .catch(() => { });

    return () => {
      active = false;
    };
  }, [propHours]);

  const effectiveHours = propHours ?? fetchedHours;

  const serviceHours = useMemo(
    () => buildServiceHours(effectiveHours),
    [effectiveHours],
  );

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
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          font-size: 14px;
        }

        .kbh-hours-day {
          color: #d1d5db;
        }

        .kbh-hours-time {
          color: #ffffff;
          font-weight: 600;
          text-align: right;
        }

        .kbh-hours-closed {
          color: #fca5a5;
          font-weight: 700;
          text-align: right;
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
                {serviceHours.map((row) => (
                  <li key={row.label} className="kbh-hours-item">
                    <span className="kbh-hours-day">{row.label}</span>
                    <span
                      className={
                        row.closed ? "kbh-hours-closed" : "kbh-hours-time"
                      }
                    >
                      {row.time}
                    </span>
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