import SiteFooter from "@/components/layout/SiteFooter";
import { getSiteInformation, SiteInformationResponse } from "@/lib/site-information";

import Link from "next/link";

type SiteSettings = SiteInformationResponse["settings"];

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

export function NewsletterSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const cateringUrl = getCateringUrl(settings);
  const isExternal = cateringUrl.startsWith("http");

  return (
    <section className="cta-section-4 section-padding pb-0 bg-white">
      <div className="container">
        <div className="row g-6">
          <div className="cta-from-content">
            <div className="section-title text-center mb-0">
              <span className="sub-title">Catering</span>
              <h2 className="sec_title">Planning a special event?</h2>
              <div className="sec-line mt-3 mb-4">
                <img src="/assets/img/home-1/sec-line.png" alt="" />
              </div>
              <p>
                Ask about catering for family celebrations, office gatherings,
                weddings, and special events.
              </p>
            </div>
            <div className="content">
              <Link
                href={cateringUrl}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="theme-btn"
              >
                View catering information
                <i className="fa-regular fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function InnerPageFooter() {
  const siteInfo = await getSiteInformation();
  const settings = siteInfo?.settings ?? null;

  return (
    <>
      <NewsletterSection settings={settings} />
      <SiteFooter />
    </>
  );
}