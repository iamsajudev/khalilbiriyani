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

function getSocialIconClass(iconClass?: string, url = ""): string {
  if (iconClass && iconClass.trim()) return iconClass;
  const lower = url.toLowerCase();
  if (lower.includes("facebook")) return "fab fa-facebook-f";
  if (lower.includes("instagram")) return "fab fa-instagram";
  if (lower.includes("twitter") || lower.includes("x.com")) {
    return "fab fa-x-twitter";
  }
  if (lower.includes("youtube")) return "fab fa-youtube";
  return "fa-solid fa-share-nodes";
}

export default function SiteFooter({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const description =
    settings?.footer_description ||
    "Authentic Bangladeshi biryani and traditional Mughlai dishes prepared with fresh ingredients and signature spices.";

  const logoSrc =
    settings?.branding?.site_logo_white ||
    settings?.branding?.site_logo_black ||
    "/assets/img/logo/mainlogo.svg";

  const phones = settings?.contact?.phones ?? [];
  const emails = settings?.contact?.emails ?? [];
  const addresses = settings?.contact?.addresses ?? [];

  const footerSections = settings?.footer_sections ?? [];
  const socialLinks = settings?.social_links ?? [];

  const siteUrl = settings?.seo?.site_url?.replace(/\/+$/, "") || "";
  const orderUrl = siteUrl ? `${siteUrl}/shop` : "/shop";
  const isOrderExternal = orderUrl.startsWith("http");

  const copyrightText =
    settings?.copyright_text ||
    `© 2026 ${companyName}. All Rights Reserved.`;

  return (
    <footer className="site-footer-root bg-[#0f1712] text-white pt-16">
      <div className="container">
        <div className="row g-4 pb-12 border-b border-white/10">
          {/* Brand & Order CTA */}
          <div className="col-xl-4 col-lg-6">
            <div className="mb-4">
              <Link href="/" className="inline-flex items-center">
                <img
                  src={logoSrc}
                  alt={companyName}
                  className="h-12 w-auto object-contain"
                />
              </Link>
            </div>
            <p className="text-sm text-white/75 leading-relaxed mb-5">
              {description}
            </p>
            <Link
              href={orderUrl}
              target={isOrderExternal ? "_blank" : undefined}
              rel={isOrderExternal ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ffc222] px-5 py-2.5 text-sm font-bold text-[#171717] no-underline hover:bg-[#f5b614] transition-colors"
            >
              <span>Order Online</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>

          {/* Dynamic Footer Sections from API */}
          {footerSections.slice(0, 2).map((section) => (
            <div className="col-xl-2 col-lg-3 col-sm-6" key={section.title}>
              <h3 className="text-base font-bold text-white mb-4">
                {section.title}
              </h3>
              <ul className="list-unstyled space-y-2 m-0 p-0">
                {section.links.map((link) => (
                  <li key={`${section.title}-${link.url}-${link.title}`}>
                    <Link
                      href={link.url}
                      className="text-sm text-white/75 hover:text-[#ffc222] no-underline transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column (Title + Value) */}
          <div className="col-xl-4 col-lg-6">
            <h3 className="text-lg font-bold text-white mb-4">Contact</h3>
            <div className="space-y-4">
              {phones.map((item, index) => {
                if (!item?.phone) return null;
                const href = item.phone.replace(/[^+\d]/g, "");
                return (
                  <a
                    key={`phone-${index}`}
                    href={`tel:${href}`}
                    className="flex items-start gap-3 text-white no-underline group"
                  >
                    <span className="w-10 h-10 rounded-full border border-[#E64103] text-[#E64103] flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-phone" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-white">
                        {item.title || "Phone"}
                      </span>
                      <span className="text-sm text-gray-300 group-hover:text-[#ffc222]">
                        {formatPhoneDisplay(item.phone)}
                      </span>
                    </div>
                  </a>
                );
              })}

              {emails.map((item, index) => {
                if (!item?.email) return null;
                return (
                  <a
                    key={`email-${index}`}
                    href={`mailto:${item.email}`}
                    className="flex items-start gap-3 text-white no-underline group"
                  >
                    <span className="w-10 h-10 rounded-full border border-[#E64103] text-[#E64103] flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-envelope" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm font-semibold text-white">
                        {item.title || "Email"}
                      </span>
                      <span className="text-sm text-white/80 group-hover:text-[#ffc222] mt-1 break-all">
                        {item.email}
                      </span>
                    </span>
                  </a>
                );
              })}

              {addresses.map((item, index) => {
                if (!item?.address) return null;
                return (
                  <div
                    key={`address-${index}`}
                    className="flex items-start gap-3 text-white"
                  >
                    <span className="w-10 h-10 rounded-full border border-[#E64103] text-[#E64103] flex items-center justify-center shrink-0">
                      <i
                        className="fa-solid fa-location-dot"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm font-semibold text-white">
                        {item.title || "Address"}
                      </span>
                      <span className="text-sm text-white/80 mt-1">
                        {item.address}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-white/75">
          <p className="m-0">{copyrightText}</p>

          <div className="flex items-center gap-4">
            {footerSections
              .flatMap((section) => section.links)
              .filter(
                (link) =>
                  link.url.includes("privacy") || link.url.includes("contact"),
              )
              .slice(0, 2)
              .map((link) => (
                <Link
                  key={`bottom-${link.url}`}
                  href={link.url}
                  className="text-white/80 hover:text-[#ffc222] no-underline"
                >
                  {link.title}
                </Link>
              ))}

            {socialLinks.map((social) => (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.url}
                className="text-white/80 hover:text-[#ffc222]"
              >
                <i
                  className={getSocialIconClass(social.icon_class, social.url)}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}