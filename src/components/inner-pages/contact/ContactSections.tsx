"use client";

import Link from "next/link";
import ContactForm from "../ContactForm";
import { SiteInformationResponse } from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

function formatPhoneDisplay(rawPhone?: string | null): string {
  if (!rawPhone) return "";
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone;
}

function resolveSiteUrl(settings: SiteSettings | null | undefined, path: string): string {
  const baseUrl = settings?.seo?.site_url?.replace(/\/+$/, "");
  return baseUrl ? `${baseUrl}${path}` : path;
}

function getCateringUrl(settings?: SiteSettings | null): string {
  const allLinks = [
    ...(settings?.footer_links ?? []),
    ...(settings?.footer_sections?.flatMap((section) => section.links) ?? []),
  ];

  const cateringLink = allLinks.find((link) =>
    link.url.toLowerCase().includes("catering")
  )?.url;

  if (!cateringLink) return "/catering";
  if (cateringLink.startsWith("http")) return cateringLink;

  return resolveSiteUrl(settings, cateringLink);
}

export function ContactLocationsSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);
  const companyName = settings?.website_name || "Khalil Biryani House";

  const orderUrl = resolveSiteUrl(settings, "/shop");
  const cateringUrl = getCateringUrl(settings);

  return (
    <section className="kbh-contact-cards-section section-padding fix">
      <div className="container">
        <div className="row g-4 justify-content-center">
          {/* Card 1: Call the restaurant */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="kbh-contact-card h-100 text-center">
              <div className="kbh-contact-icon-wrap" aria-hidden="true">
                <i className="fa-solid fa-phone" />
              </div>
              <span className="kbh-contact-kicker">Direct Line</span>
              <h2 className="kbh-contact-title">Call the restaurant</h2>
              <p className="kbh-contact-desc">
                Speak with our team for order assistance, pickup updates, or
                general inquiries.
              </p>
              <div className="kbh-contact-action-box">
                <span className="kbh-contact-label">Phone</span>
                {phoneHref ? (
                  <Link href={`tel:${phoneHref}`} className="kbh-contact-link">
                    {phoneDisplay}
                  </Link>
                ) : (
                  <span className="kbh-contact-link">Contact via form</span>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: Order online */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="kbh-contact-card h-100 text-center">
              <div className="kbh-contact-icon-wrap" aria-hidden="true">
                <i className="fa-solid fa-bowl-food" />
              </div>
              <span className="kbh-contact-kicker">Fresh &amp; Hot</span>
              <h2 className="kbh-contact-title">Order online</h2>
              <p className="kbh-contact-desc">
                Browse our full menu of Kacchi Biriyani, Polao, Tehari, Kebabs,
                and platters.
              </p>
              <div className="kbh-contact-action-box">
                <span className="kbh-contact-label">Official ordering</span>
                <Link
                  href={orderUrl}
                  target={orderUrl.startsWith("http") ? "_blank" : undefined}
                  rel={orderUrl.startsWith("http") ? "noreferrer" : undefined}
                  className="kbh-contact-link"
                >
                  <span>Visit {companyName}</span>
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3: Catering */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="kbh-contact-card h-100 text-center">
              <div className="kbh-contact-icon-wrap" aria-hidden="true">
                <i className="fa-solid fa-users" />
              </div>
              <span className="kbh-contact-kicker">Events &amp; Feasts</span>
              <h2 className="kbh-contact-title">Catering</h2>
              <p className="kbh-contact-desc">
                Planning a family gathering, wedding feast, or office lunch?
                Explore event options.
              </p>
              <div className="kbh-contact-action-box">
                <span className="kbh-contact-label">Ask about your event</span>
                <Link
                  href={cateringUrl}
                  target={cateringUrl.startsWith("http") ? "_blank" : undefined}
                  rel={cateringUrl.startsWith("http") ? "noreferrer" : undefined}
                  className="kbh-contact-link"
                >
                  <span>View catering information</span>
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .kbh-contact-cards-section {
          background: linear-gradient(180deg, #faf8f5 0%, #f5f3ef 100%);
        }

        .kbh-contact-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 22px;
          padding: 36px 28px;
          box-shadow: 0 12px 30px rgba(20, 20, 20, 0.04);
          transition: transform 0.25s ease, border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .kbh-contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(230, 65, 3, 0.28);
          box-shadow: 0 18px 38px rgba(230, 65, 3, 0.09);
        }

        .kbh-contact-icon-wrap {
          width: 66px;
          height: 66px;
          border-radius: 20px;
          background: linear-gradient(135deg, #e64103 0%, #ff6b2b 100%);
          color: #ffffff;
          font-size: 1.55rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          box-shadow: 0 10px 22px rgba(230, 65, 3, 0.24);
        }

        .kbh-contact-kicker {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #9e4f00;
          background: #ffefc7;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .kbh-contact-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #171717;
          margin-bottom: 10px;
        }

        .kbh-contact-desc {
          font-size: 0.92rem;
          color: #5c636a;
          line-height: 1.6;
          margin-bottom: 22px;
          max-width: 310px;
        }

        .kbh-contact-action-box {
          margin-top: auto;
          width: 100%;
          padding-top: 18px;
          border-top: 1px solid #f0f0f0;
        }

        .kbh-contact-label {
          display: block;
          font-size: 0.78rem;
          font-weight: 600;
          color: #7a828a;
          margin-bottom: 5px;
        }

        .kbh-contact-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font-size: 1rem;
          font-weight: 700;
          color: #e64103;
          text-decoration: none;
          overflow-wrap: anywhere;
          transition: color 0.2s ease;
        }

        .kbh-contact-link:hover {
          color: #171717;
        }

        .kbh-contact-link:focus-visible {
          outline: 2px solid #e64103;
          outline-offset: 4px;
          border-radius: 6px;
        }
      `}</style>
    </section>
  );
}

export function ContactMapFormSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const description =
    settings?.footer_description ||
    "Authentic Bangladeshi cuisine prepared with fresh ingredients and signature spices.";

  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);
  const address = settings?.contact?.addresses?.[0]?.address ?? "";
  const orderUrl = resolveSiteUrl(settings, "/shop");

  return (
    <section className="kbh-contact-main-section section-padding fix pt-0">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          {/* Left Dark Royal Info Card */}
          <div className="col-xl-6 col-lg-6">
            <div className="kbh-contact-info-panel h-100">
              <div
                className="kbh-info-glow kbh-info-glow-gold"
                aria-hidden="true"
              />
              <div
                className="kbh-info-glow kbh-info-glow-red"
                aria-hidden="true"
              />

              <div className="position-relative" style={{ zIndex: 1 }}>
                <span className="kbh-dark-badge">
                  <i className="fa-solid fa-crown me-2" aria-hidden="true" />
                  {companyName}
                </span>

                <h2 className="kbh-dark-heading">Get in touch</h2>
                <div className="kbh-gold-bar" aria-hidden="true" />

                <p className="kbh-dark-copy">{description}</p>
                <p className="kbh-dark-copy-muted">
                  Contact the restaurant directly for current hours,
                  availability, and catering questions.
                  {address ? ` Location: ${address}.` : ""}
                </p>

                <div className="kbh-dark-highlights">
                  {phoneHref && (
                    <Link
                      href={`tel:${phoneHref}`}
                      className="kbh-dark-highlight-item"
                    >
                      <span
                        className="kbh-dark-highlight-icon"
                        aria-hidden="true"
                      >
                        <i className="fa-solid fa-phone-volume" />
                      </span>
                      <div className="kbh-dark-highlight-text">
                        <span className="kbh-dark-highlight-label">
                          Call Us Directly
                        </span>
                        <strong className="kbh-dark-highlight-value">
                          {phoneDisplay}
                        </strong>
                      </div>
                    </Link>
                  )}

                  <Link
                    href={orderUrl}
                    target={orderUrl.startsWith("http") ? "_blank" : undefined}
                    rel={orderUrl.startsWith("http") ? "noreferrer" : undefined}
                    className="kbh-dark-highlight-item"
                  >
                    <span className="kbh-dark-highlight-icon" aria-hidden="true">
                      <i className="fa-solid fa-utensils" />
                    </span>
                    <div className="kbh-dark-highlight-text">
                      <span className="kbh-dark-highlight-label">
                        Online Ordering
                      </span>
                      <strong className="kbh-dark-highlight-value">
                        Order Fresh Biriyani &amp; Platters
                      </strong>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="col-xl-6 col-lg-6">
            <div className="kbh-contact-form-panel h-100">
              <div className="kbh-form-header">
                <span className="kbh-form-kicker">Send a message</span>
                <h2 className="kbh-form-heading">Contact us</h2>
                <div className="kbh-accent-bar" aria-hidden="true" />
                <p className="kbh-form-note">
                  Online messages are unavailable right now. Please call the
                  restaurant directly.
                </p>
              </div>

              <div className="kbh-form-body">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .kbh-contact-main-section {
          background: #f5f3ef;
        }

        .kbh-contact-info-panel {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            145deg,
            #161616 0%,
            #24201e 58%,
            #121212 100%
          );
          color: #ffffff;
          border-radius: 24px;
          padding: clamp(28px, 4vw, 44px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 18px 42px rgba(15, 15, 15, 0.14);
        }

        .kbh-info-glow {
          position: absolute;
          border-radius: 999px;
          pointer-events: none;
        }

        .kbh-info-glow-gold {
          width: 320px;
          height: 320px;
          top: -120px;
          right: -90px;
          background: radial-gradient(
            circle,
            rgba(255, 194, 34, 0.18) 0%,
            rgba(255, 194, 34, 0) 70%
          );
        }

        .kbh-info-glow-red {
          width: 280px;
          height: 280px;
          bottom: -100px;
          left: -80px;
          background: radial-gradient(
            circle,
            rgba(230, 65, 3, 0.22) 0%,
            rgba(230, 65, 3, 0) 70%
          );
        }

        .kbh-dark-badge {
          display: inline-flex;
          align-items: center;
          background: #ffc222;
          color: #171717;
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 16px;
        }

        .kbh-dark-heading {
          font-size: clamp(1.75rem, 2.8vw, 2.3rem);
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .kbh-gold-bar {
          width: 56px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #e64103 0%, #ffc222 100%);
          margin-bottom: 20px;
        }

        .kbh-dark-copy {
          color: rgba(255, 255, 255, 0.88);
          font-size: 0.98rem;
          line-height: 1.7;
          margin-bottom: 12px;
        }

        .kbh-dark-copy-muted {
          color: rgba(255, 255, 255, 0.68);
          font-size: 0.9rem;
          line-height: 1.65;
          margin-bottom: 24px;
        }

        .kbh-dark-highlights {
          display: grid;
          gap: 12px;
        }

        .kbh-dark-highlight-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.09);
          text-decoration: none;
          color: #ffffff;
          transition: background-color 0.22s ease, border-color 0.22s ease,
            transform 0.22s ease;
        }

        .kbh-dark-highlight-item:hover {
          background: rgba(255, 255, 255, 0.09);
          border-color: rgba(255, 194, 34, 0.45);
          transform: translateX(3px);
          color: #ffffff;
        }

        .kbh-dark-highlight-item:focus-visible {
          outline: 2px solid #ffc222;
          outline-offset: 3px;
        }

        .kbh-dark-highlight-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(230, 65, 3, 0.22);
          color: #ffc222;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }

        .kbh-dark-highlight-text {
          min-width: 0;
          flex: 1 1 auto;
        }

        .kbh-dark-highlight-label {
          display: block;
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.65);
        }

        .kbh-dark-highlight-value {
          display: block;
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
          overflow-wrap: anywhere;
        }

        .kbh-contact-form-panel {
          background: #ffffff;
          border-radius: 24px;
          padding: clamp(28px, 4vw, 44px);
          border: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 14px 36px rgba(20, 20, 20, 0.05);
        }

        .kbh-form-kicker {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #e64103;
          background: #fff1eb;
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .kbh-form-heading {
          font-size: clamp(1.75rem, 2.8vw, 2.25rem);
          font-weight: 800;
          color: #171717;
          margin-bottom: 12px;
        }

        .kbh-accent-bar {
          width: 52px;
          height: 4px;
          border-radius: 999px;
          background: #e64103;
          margin-bottom: 14px;
        }

        .kbh-form-note {
          font-size: 0.88rem;
          color: #6c757d;
          line-height: 1.6;
          margin-bottom: 24px;
        }
      `}</style>
    </section>
  );
}