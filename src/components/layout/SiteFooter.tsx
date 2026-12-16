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
  const normalized = iconClass.toLowerCase();
  if (normalized.includes("facebook") || url.includes("facebook.com")) {
    return "fa-brands fa-facebook-f";
  }
  if (normalized.includes("instagram") || url.includes("instagram.com")) {
    return "fa-brands fa-instagram";
  }
  if (normalized.includes("tiktok") || url.includes("tiktok.com")) {
    return "fa-brands fa-tiktok";
  }
  return iconClass.replace(/^fab\s+/, "fa-brands ") || "fa-solid fa-link";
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

  const brandName = settings?.website_name || "Khalil Biryani House";
  const logoSrc = settings?.branding?.site_logo_white || "/logo-main.svg";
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

  const primaryPhone = settings?.contact?.phones?.[0]?.title?.trim() || "";
  const primaryEmail = settings?.contact?.emails?.[0]?.title?.trim() || "";
  const primaryAddress = settings?.contact?.addresses?.[0]?.title?.trim() || "";
  const siteUrl = settings?.seo?.site_url || "/menu";
  const copyrightText =
    settings?.copyright_text ||
    `Copyright © ${new Date().getFullYear()} ${brandName}. All Rights Reserved.`;
  const developer = settings?.developer;

  return (
    <footer
      className="footer-section-9 bg-cover fix"
      style={{ backgroundImage: "url('/assets/img/home-9/footer-bg.jpg')" }}
    >
      <div className="footer-top">
        <img src="/assets/img/home-9/footer-top.png" alt="" />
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
                  <img src={logoSrc} alt={brandName} width={"200px"} />
                </Link>
                {description && <p className="text">{description}</p>}
                {socialLinks.length > 0 && (
                  <div className="social-icon d-flex align-items-center">
                    {socialLinks.map((socialLink) => (
                      <Link
                        key={`${socialLink.url}-${socialLink.icon_class}`}
                        href={socialLink.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={socialLink.icon_class}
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
                    {settings?.site_motto ||
                      "Bring authentic flavors to your table"}
                  </h2>
                  <Link
                    className="theme-btn"
                    href="https://khalilbiryanihouse.com/order-online/"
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
                          <FooterHeading>Menu Highlights</FooterHeading>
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
                                <p>
                                  <Link href={`tel:${primaryPhone}`}>
                                    {primaryPhone}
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
                                <p>
                                  <Link href={`mailto:${primaryEmail}`}>
                                    {primaryEmail}
                                  </Link>
                                </p>
                              </div>
                            </li>
                          )}
                          {primaryAddress ? (
                            <li>
                              <div className="icon">
                                <i className="fa-regular fa-location-dot" />
                              </div>
                              <div className="content">
                                <p>{primaryAddress}</p>
                              </div>
                            </li>
                          ) : (
                            <li>
                              <div className="icon">
                                <i className="fa-solid fa-utensils" />
                              </div>
                              <div className="content">
                                <p>
                                  <Link href={siteUrl}>Official menu</Link>
                                </p>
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
                  Crafted by{" "}
                  <Link href={developer.url} target="_blank" rel="noreferrer">
                    <span className="text-danger">{developer.text}</span>
                  </Link>
                  .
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