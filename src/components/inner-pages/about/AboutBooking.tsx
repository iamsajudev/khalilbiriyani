import { SiteInformationResponse } from "@/lib/site-information";
import Link from "next/link";

type SiteSettings = SiteInformationResponse["settings"];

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

export default function AboutBooking({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);
  const cateringUrl = getCateringUrl(settings);
  const isExternal = cateringUrl.startsWith("http");

  return (
    <section className="contact-booking-section-3 fix section-padding">
      <div className="container">
        <div
          className="contact-booking-wrapper-3 relative bg-cover bg-center bg-no-repeat rounded-[30px] overflow-hidden p-10 md:p-16 lg:p-20 text-center flex flex-col items-center justify-center"
          style={{
            backgroundImage: "url(/assets/img/home-3/booking-bg.jpg)",
          }}
        >
          {/* কালো ওভারলে যাতে টেক্সট ফুটে ওঠে */}
          <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />

          {/* শেপ (আপনি চাইলে এটি সরাতে পারেন) */}
          <div className="tomato-shape relative z-10 mb-6">
            <img
              src="/assets/img/home-3/tomato-3.png"
              alt="shape"
              className="w-16 h-16 object-contain"
            />
          </div>

          <h2 className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Plan catering for your next event
          </h2>

          <p className="relative z-10 text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Family celebrations, office gatherings, weddings, and special
            events. Contact {companyName} to discuss catering.
          </p>

          <Link
            href={cateringUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            className="relative z-10 inline-flex items-center gap-2 !bg-[#E64103] !text-white px-8 py-3.5 rounded-full font-bold hover:!bg-[#c93802] transition-colors"
          >
            View catering information
            <i className="fa-regular fa-arrow-up-right" />
          </Link>

          {phoneHref && (
            <p className="relative z-10 mt-6 text-white/80 font-medium">
              Call us:{" "}
              <Link
                href={`tel:${phoneHref}`}
                className="text-white hover:text-[#E64103] underline transition-colors"
              >
                {phoneDisplay}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}