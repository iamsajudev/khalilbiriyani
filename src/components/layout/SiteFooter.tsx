import Link from "next/link";
import { getSiteInformation } from "@/lib/site-information";

const fallbackQuickLinks = [
  { title: "About Us", url: "/about" },
  { title: "Our Menu", url: "/menu" },
  { title: "Contact Us", url: "/contact" },
  { title: "Privacy Policy", url: "/privacy-policy" },
  { title: "Frequently Asked Questions", url: "/faq" },
];

function resolveIconClass(iconClass: string, url: string): string {
  const normalized = (iconClass || "").toLowerCase();
  const lowerUrl = (url || "").toLowerCase();

  if (normalized.includes("facebook") || lowerUrl.includes("facebook.com")) {
    return "fa-brands fa-facebook-f";
  }
  if (normalized.includes("instagram") || lowerUrl.includes("instagram.com")) {
    return "fa-brands fa-instagram";
  }
  if (normalized.includes("tiktok") || lowerUrl.includes("tiktok.com")) {
    return "fa-brands fa-tiktok";
  }
  if (normalized.includes("twitter") || lowerUrl.includes("x.com") || lowerUrl.includes("twitter.com")) {
    return "fa-brands fa-x-twitter";
  }
  if (normalized.includes("youtube") || lowerUrl.includes("youtube.com")) {
    return "fa-brands fa-youtube";
  }

  return iconClass.replace(/^fab\s+/, "fa-brands ") || "fa-solid fa-link";
}

function formatPhoneDisplay(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone;
}

function FooterHeading({ children }: { children: string }) {
  return (
    <div className="widget-head">
      <span className="widget-title">{children}</span>
      <div className="dashed" />
    </div>
  );
}

export default async function SiteFooter() {
  const siteInfo = await getSiteInformation();
  const settings = siteInfo?.settings;

  const brandName = settings?.website_name || "";

  // ✅ White logo first for dark footer background
  const logoSrc =
    settings?.branding?.site_logo_white?.trim() ||
    settings?.branding?.site_logo_black?.trim() ||
    "/assets/img/logo/mainlogo.svg";

  const description = settings?.footer_description || "";
  const socialLinks = settings?.social_links ?? [];
  const footerSections = settings?.footer_sections ?? [];

  const informationSection = footerSections.find(
    (section) => section.title.toLowerCase() === "information"
  );
  const quickLinks =
    informationSection?.links && informationSection.links.length > 0
      ? informationSection.links
      : settings?.footer_links && settings.footer_links.length > 0
        ? settings.footer_links
        : fallbackQuickLinks;

  const shopBySection = footerSections.find(
    (section) => section.title.toLowerCase() === "shop by"
  );
  const menuHighlightLinks = shopBySection?.links ?? [];

  const phoneEntry = settings?.contact?.phones?.[0];
  const emailEntry = settings?.contact?.emails?.[0];
  const addressEntry = settings?.contact?.addresses?.[0];

  const primaryPhone = phoneEntry?.phone?.trim() || "";
  const primaryPhoneHref = primaryPhone.replace(/[^+\d]/g, "");
  const primaryPhoneDisplay = primaryPhone ? formatPhoneDisplay(primaryPhone) : "";
  const primaryEmail = emailEntry?.email?.trim() || "";
  const primaryAddress = addressEntry?.address?.trim() || "";

  const siteUrl = settings?.seo?.site_url?.replace(/\/+$/, "") || "";
  const orderUrl = siteUrl ? `${siteUrl}/shop` : "/shop";
  const isOrderExternal = orderUrl.startsWith("http");

  const copyrightText =
    settings?.copyright_text ||
    `Copyright © ${new Date().getFullYear()} ${brandName}. All Rights Reserved.`;
  const developer = settings?.developer;

  return (
    <footer
      className="footer-section-9 bg-cover fix"
      style={{
        backgroundImage: "url('/assets/img/home-9/footer-bg.jpg')",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="footer-top" style={{ left: 0, right: 0, width: "100%" }}>
        <img
          src="/assets/img/home-9/footer-top.png"
          alt=""
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </div>
      <div className="footer-shape-1">
        <img src="/assets/img/home-9/footer-shape-1.png" alt="" />
      </div>
      <div className="footer-shape-3">
        <img src="/assets/img/home-9/footer-shape-3.png" alt="" />
      </div>
      <div className="footer-shape-4">
        <img src="/assets/img/home-9/footer-shape-4.png" alt="" />
      </div>

      <div className="container-fluid">
        <div className="footer-widget-wrapper-9">
          <div className="row g-4">
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="footer-left-items">
                <Link href="/" className="footer-logo" aria-label={brandName}>
                  {logoSrc && (
                    <img
                      src={logoSrc}
                      alt={brandName}
                      width={200}
                      style={{ height: "auto", objectFit: "contain" }}
                    />
                  )}
                </Link>
                {description && <p className="text">{description}</p>}

                {/* ✅ Dynamic Social Links */}
                {socialLinks.length > 0 && (
                  <div className="social-icon d-flex align-items-center">
                    {socialLinks.map((socialLink, index) => (
                      <Link
                        key={`${socialLink.url}-${socialLink.icon_class}-${index}`}
                        href={socialLink.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={socialLink.url}
                      >
                        <i
                          className={resolveIconClass(
                            socialLink.icon_class,
                            socialLink.url
                          )}
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="col-xxl-8 col-xl-8 col-lg-8">
              <div className="footer-right-items">
                <div className="footer-shape">
                  <img src="/assets/img/home-9/footer-shape-2.png" alt="" />
                </div>

                <div className="footer-top-items">
                  <h2>
                    {settings?.site_motto || "Authentic Bangladeshi Cuisine"}
                  </h2>
                  <Link
                    className="theme-btn"
                    href={orderUrl}
                    target={isOrderExternal ? "_blank" : undefined}
                    rel={isOrderExternal ? "noreferrer" : undefined}
                  >
                    Order Online <i className="fa-regular fa-arrow-right" />
                  </Link>
                </div>

                <div className="footer-widget-area-10">
                  <div className="row g-4 justify-content-between">
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                      <div className="footer-widget-items">
                        <FooterHeading>
                          {informationSection?.title || "Quick Links"}
                        </FooterHeading>
                        <ul className="list-items">
                          {quickLinks.map((item) => (
                            <li key={`${item.url}-${item.title}`}>
                              <Link href={item.url}>{item.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {menuHighlightLinks.length > 0 && (
                      <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                        <div className="footer-widget-items">
                          <FooterHeading>
                            {shopBySection?.title || "Menu Highlights"}
                          </FooterHeading>
                          <ul className="list-items">
                            {menuHighlightLinks.map((item) => (
                              <li key={`${item.url}-${item.title}`}>
                                <Link href={item.url}>{item.title}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                      <div className="footer-widget-items">
                        <FooterHeading>Contact</FooterHeading>
                        <ul className="footer-contact">
                          {primaryPhone && (
                            <li>
                              <div className="icon">
                                <i className="fa-regular fa-phone" />
                              </div>
                              <div className="content">
                                <span className="d-block small opacity-75">
                                  {phoneEntry?.title || "Phone"}
                                </span>
                                <p>
                                  <Link href={`tel:${primaryPhoneHref}`}>
                                    {primaryPhoneDisplay}
                                  </Link>
                                </p>
                              </div>
                            </li>
                          )}
                          {primaryEmail && (
                            <li>
                              <div className="icon">
                                <i className="fa-regular fa-envelope" />
                              </div>
                              <div className="content">
                                <span className="d-block small opacity-75">
                                  {emailEntry?.title || "Email"}
                                </span>
                                <p>
                                  <Link href={`mailto:${primaryEmail}`}>
                                    {primaryEmail}
                                  </Link>
                                </p>
                              </div>
                            </li>
                          )}
                          {primaryAddress && (
                            <li>
                              <div className="icon">
                                <i className="fa-regular fa-location-dot" />
                              </div>
                              <div className="content">
                                <span className="d-block small opacity-75">
                                  {addressEntry?.title || "Address"}
                                </span>
                                <p>{primaryAddress}</p>
                              </div>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-10a">
        <div className="container-fluid">
          <div className="bottom-wrapper">
            <p>
              {copyrightText}
              {developer?.text && developer?.url && (
                <>
                  {" "}
                  <span className="pe-2">{developer.text}</span>
                  <Link
                    href={developer.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5"
                  >
                    <img
                      src="/dev-logo-white-.png"
                      alt={`${developer.text} logo`}
                      width={75}
                      style={{ display: "inline-block", height: "20px", width: "auto" }}
                    />
                  </Link>
                </>
              )}
            </p>
            <ul>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}