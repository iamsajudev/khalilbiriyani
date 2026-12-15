import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { catalogProducts } from "@/components/shop/products";

const socialIcons: Record<string, string> = {
  Facebook: "fa-brands fa-facebook-f",
  TikTok: "fa-brands fa-tiktok",
  Instagram: "fa-brands fa-instagram",
};

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Menu", href: "/menu" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Frequently Asked Questions", href: "/faq" },
];

function FooterHeading({ children }: { children: string }) {
  return (
    <div className="widget-head">
      <span className="widget-title">{children}</span>
      <div className="dashed" />
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer
      className="footer-section-9 bg-cover fix"
      style={{ backgroundImage: "url('/assets/img/home-9/footer-bg.jpg')" }}
    >
      <div className="footer-top"><img src="/assets/img/home-9/footer-top.png" alt="" /></div>
      <div className="footer-shape-1"><img src="/assets/img/home-9/footer-shape-1.png" alt="" /></div>
      <div className="footer-shape-3"><img src="/assets/img/home-9/footer-shape-3.png" alt="" /></div>
      <div className="footer-shape-4"><img src="/assets/img/home-9/footer-shape-4.png" alt="" /></div>
      <div className="container-fluid">
        <div className="footer-widget-wrapper-9">
          <div className="row g-4">
            <div className="col-xxl-4 col-xl-4 col-lg-4">
              <div className="footer-left-items">
                <Link href="/" className="footer-logo" aria-label={mockData.company.name}>
                  <img src="/logo-main.svg" alt={mockData.company.name} />
                </Link>
                <p className="text">{mockData.company.description}</p>
                <div className="social-icon d-flex align-items-center">
                  {mockData.company.socialLinks.map((socialLink) => (
                    <Link
                      key={socialLink.name}
                      href={socialLink.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={socialLink.name}
                    >
                      <i className={socialIcons[socialLink.name] ?? "fa-solid fa-link"} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-xxl-8 col-xl-8 col-lg-8">
              <div className="footer-right-items">
                <div className="footer-shape">
                  <img src="/assets/img/home-9/footer-shape-2.png" alt="" />
                </div>
                <div className="footer-top-items">
                  <h2>Bring authentic flavors to your table</h2>
                  <Link className="theme-btn" href={mockData.company.orderUrl} target="_blank" rel="noreferrer">
                    Order Online <i className="fa-regular fa-arrow-right" />
                  </Link>
                </div>
                <div className="footer-widget-area-10">
                  <div className="row g-4 justify-content-between">
                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                      <div className="footer-widget-items">
                        <FooterHeading>Quick Links</FooterHeading>
                        <ul className="list-items">
                          {quickLinks.map((item) => (
                            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                      <div className="footer-widget-items">
                        <FooterHeading>Menu Highlights</FooterHeading>
                        <ul className="list-items">
                          {catalogProducts.slice(0, 4).map((product) => (
                            <li key={product.id}>
                              <Link href={`/shop-details?product=${product.id}`}>{product.name}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                      <div className="footer-widget-items">
                        <FooterHeading>Contact</FooterHeading>
                        <ul className="footer-contact">
                          <li>
                            <div className="icon"><i className="fa-regular fa-phone" /></div>
                            <div className="content"><p><Link href={`tel:${mockData.company.phone}`}>{mockData.company.phoneDisplay}</Link></p></div>
                          </li>
                          <li>
                            <div className="icon"><i className="fa-regular fa-envelope" /></div>
                            <div className="content"><p><Link href={mockData.company.website} target="_blank" rel="noreferrer">Visit our website</Link></p></div>
                          </li>
                          <li>
                            <div className="icon"><i className="fa-solid fa-utensils" /></div>
                            <div className="content"><p><Link href={mockData.company.menuUrl} target="_blank" rel="noreferrer">Official menu</Link></p></div>
                          </li>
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
            <p>Copyright &copy; {mockData.company.name}. All rights reserved.</p>
            <ul>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
