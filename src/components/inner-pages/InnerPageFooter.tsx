import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { catalogProducts } from "@/components/shop/products";

export function NewsletterSection() {
  return (
    <section className="cta-section-4 section-padding pb-0 bg-white">
      <div className="shape-1 d-none d-xl-block">
        <img width="270" height="270" src="/assets/img/home-3/authentic-indian-biryani-served-traditional-clay.png" alt="img" />
      </div>
      <div className="shape-2 d-none d-xl-block">
        <img width="270" height="270" src="/assets/img/home-3/picture-mutton-biryani.png" alt="img" />
      </div>
      <div className="shape-3 d-none d-xl-block float-bob-y">
        <img src="/assets/img/home-2/footer-shape2.png" alt="img" />
      </div>
      <div className="container">
        <div className="row g-6">
          <div className="cta-from-content">
            <div className="section-title text-center mb-0">
              <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                Catering
              </span>
              <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                Planning a special event?
              </h2>
              <div className="sec-line mt-3 mb-4">
                <img src="/assets/img/home-1/sec-line.png" alt="img" />
              </div>
              <p className="wow fadeInUp" data-wow-delay=".3s">
                Ask about catering for family celebrations, office gatherings,
                weddings, and special events.
              </p>
            </div>
            <div className="content wow fadeInUp" data-wow-delay=".5s">
              <a
                href={mockData.company.cateringUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn"
              >
                View catering information
                <i className="fa-regular fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FooterWidgetHeading({ children }: { children: string }) {
  return (
    <div className="widget-head">
      <span className="widget-title">{children}</span>
      <div className="dashed" />
    </div>
  );
}

function InnerFooter() {
  return (
    <div
      className="footer-section-4 fix pb-0 footer-fix-padding-7 bg-white"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.72)), url("/assets/img/home-3/tasty-chicken-biryani-image-with-garnish-and-spice-layers-free-photo.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <footer className=" fix  bg-white">
        <div className="container">
          <div className="footer-widget-wrapper style-widget-wrapper-4">
            <div className="row">
              <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 wow fadeInUp">
                <div className="footer-widget-items">
                  <FooterWidgetHeading>Call &amp; order</FooterWidgetHeading>
                  <ul className="opening-hours-list">
                    <li>
                      <a href={`tel:${mockData.company.phone}`}>
                        {mockData.company.phoneDisplay}
                      </a>
                    </li>
                    <li>
                      <a
                        href={mockData.company.orderUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Official online ordering
                      </a>
                    </li>
                  </ul>
                  <div className="social-icon d-flex align-items-center">
                    {mockData.company.socialLinks.map((socialLink) => (
                      <a
                        key={socialLink.name}
                        href={socialLink.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={socialLink.name}
                      >
                        <i
                          className={
                            socialLink.name === "Facebook"
                              ? "fa-brands fa-facebook-f"
                              : socialLink.name === "TikTok"
                                ? "fa-brands fa-tiktok"
                                : "fa-brands fa-instagram"
                          }
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-xxl-2 col-xl-3 col-lg-2 col-md-3 col-sm-6 wow fadeInUp" data-wow-delay=".2s">
                <div className="footer-widget-items">
                  <FooterWidgetHeading>Information</FooterWidgetHeading>
                  <ul className="list-items">
                    {[
                      { label: "About us", href: "/about" },
                      { label: "Our menu", href: "/menu" },
                      { label: "Contact", href: "/contact" },
                      { label: "Privacy notice", href: "/privacy-policy" },
                      { label: "Shop", href: "/shop" },
                      { label: "Catering", href: "/contact" },
                    ].map((item) => (
                      <li key={item.label}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-xxl-3 col-xl-3 col-lg-4 col-md-5 col-sm-6 wow fadeInUp" data-wow-delay=".4s">
                <div className="footer-widget-items">
                  <div className="footer-content">
                    <div className="footer-logo">
                      <Link href="/">
                        <img className="w-30" src="/assets/img/logo/mainlogo.svg" alt="KhalilBiriyani" />
                      </Link>
                    </div>
                    <p className="text">
                      {mockData.company.description}
                    </p>
                    <h2>
                      <a href={`tel:${mockData.company.phone}`}>
                        {mockData.company.phoneDisplay}
                      </a>
                    </h2>
                  </div>
                </div>
              </div>
              <div className="col-xxl-2 col-xl-3 col-lg-3 ps-xl-5 col-md-6 col-sm-6 col-6 wow fadeInUp" data-wow-delay=".6s">
                <div className="footer-widget-items">
                  <FooterWidgetHeading>Our Products</FooterWidgetHeading>
                  <ul className="list-items">
                    {catalogProducts.slice(0, 6).map((product) => (
                      <li key={product.id}>
                        <Link href={`/shop-details?product=${product.id}`}>
                          <i className="fa-solid fa-chevron-right" /> {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-xxl-2 col-xl-3 col-lg-4 ps-xxl-5 col-md-6 col-sm-6 col-6 wow fadeInUp" data-wow-delay=".8s">
                <div className="footer-widget-items">
                  <FooterWidgetHeading>Quick Links</FooterWidgetHeading>
                  <ul className="list-items">
                    <li><Link href="/about">About Us</Link></li>
                    <li><Link href="/menu">Our Menu</Link></li>
                    <li><Link href="/contact">Contact Us</Link></li>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                    <li><Link href="/faq">FAQ’s</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom style-3">
          <div className="container">
            <div className="footer-bottom-wrapper">
              <p>
                Copyright &copy; {mockData.company.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function InnerPageFooter() {
  return (
    <>
      <NewsletterSection />
      <InnerFooter />
    </>
  );
}
