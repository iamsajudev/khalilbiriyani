import { SiteInformationResponse } from "@/lib/site-information";
import Link from "next/link";

type SiteSettings = SiteInformationResponse["settings"];

const features = [
  "Traditional Bangladeshi recipes",
  "Aromatic spices",
  "Quality ingredients",
  "Warm hospitality",
];

function formatPhoneDisplay(rawPhone?: string | null): string {
  if (!rawPhone) return "";
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone;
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

  const baseUrl = settings?.seo?.site_url?.replace(/\/+$/, "");
  return baseUrl ? `${baseUrl}${cateringLink}` : cateringLink;
}

export function ReservationFeatureSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";

  return (
    <section className="feature-section fix">
      <div className="row g-0">
        {features.map((feature, index) => (
          <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6" key={feature}>
            <div
              className={`feature-box-items style-two${index === 1 ? " active" : ""}`}
            >
              <div className="content">
                <h2 className="title">{feature}</h2>
                <p>{companyName} brings traditional flavors to the table.</p>
              </div>
              <span className="number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReservationBookingSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);

  const logoSrc =
    settings?.branding?.site_logo_white ||
    settings?.branding?.site_logo_black ||
    "/assets/img/logo/mainlogo.svg";

  const cateringUrl = getCateringUrl(settings);
  const isExternal = cateringUrl.startsWith("http");

  return (
    <section
      className="comboo-offer-section-two section-padding bg-cover pb-0"
      style={{
        backgroundImage: "url('/assets/img/home-2/comboo-offer-bg.jpg')",
      }}
    >
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="comboo-offer-content-two">
              <div className="section-title mb-0">
                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                  Catering inquiries
                </span>
                <h2 className="tx-title sec_title tz-itm-title tz-itm-anim text-white">
                  Bring {companyName}&apos;s flavors to your next gathering
                </h2>
                <div className="sec-line mt-3">
                  <img src="/assets/img/home-1/sec-line.png" alt="" />
                </div>
              </div>
              <p className="text">
                Ask the restaurant about catering for family celebrations,
                office gatherings, weddings, and special events.
              </p>
              {phoneHref && (
                <Link href={`tel:${phoneHref}`} className="number">
                  {phoneDisplay}
                </Link>
              )}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="comboo-contact-form">
              <div className="logo">
                <img src={logoSrc} alt={companyName} />
              </div>
              <h2 className="title">Catering</h2>
              <p className="text">
                For current availability and event details, contact the
                restaurant directly.
              </p>
              <Link
                href={cateringUrl}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="theme-btn"
              >
                View official catering information
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}