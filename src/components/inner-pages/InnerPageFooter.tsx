import Link from "next/link";
import NewsletterSignupForm from "./NewsletterSignupForm";

const products = [
  "BBQ Pizza TinTin",
  "Burger Kingo",
  "Chicken Sandwich",
  "Chocolate Donuts",
  "BBQ Pizza TinTin",
  "French Fries",
];

export function NewsletterSection() {
  return (
    <section className="cta-section-4 section-padding pb-0 bg-white">
      <div className="shape-1 d-none d-xl-block">
        <img src="/assets/img/home-2/footer-shape1.png" alt="img" />
      </div>
      <div className="shape-2 d-none d-xl-block">
        <img src="/assets/img/home-2/footer-shape3.png" alt="img" />
      </div>
      <div className="shape-3 d-none d-xl-block float-bob-y">
        <img src="/assets/img/home-2/footer-shape2.png" alt="img" />
      </div>
      <div className="container">
        <div className="row g-6">
          <div className="cta-from-content">
            <div className="section-title text-center mb-0">
              <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                Our Newsletter
              </span>
              <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                Get <span>10% off</span> Your order!
              </h2>
              <div className="sec-line mt-3 mb-4">
                <img src="/assets/img/home-1/sec-line.png" alt="img" />
              </div>
              <p className="wow fadeInUp" data-wow-delay=".3s">
                Enter your email and receive a 10% discount on your next order!
              </p>
            </div>
            <div className="content wow fadeInUp" data-wow-delay=".5s">
              <NewsletterSignupForm />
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
    <footer className="footer-section-4 fix pb-0 bg-white footer-fix-padding-7">
      <div className="container">
        <div className="footer-widget-wrapper style-widget-wrapper-4">
          <div className="row">
            <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 wow fadeInUp">
              <div className="footer-widget-items">
                <FooterWidgetHeading>Opening Hours</FooterWidgetHeading>
                <ul className="opening-hours-list">
                  <li>
                    <span>Hours:</span> 9.30am – 6.30pm
                  </li>
                  <li>Monday to Friday</li>
                  <li className="style-4">
                    <span>Sunday:</span> Closed
                  </li>
                </ul>
                <div className="social-icon d-flex align-items-center">
                  <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                  <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                  <a href="#" aria-label="Dribbble"><i className="fa-regular fa-basketball" /></a>
                  <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
                </div>
              </div>
            </div>
            <div className="col-xxl-2 col-xl-3 col-lg-2 col-md-3 col-sm-6 wow fadeInUp" data-wow-delay=".2s">
              <div className="footer-widget-items">
                <FooterWidgetHeading>Information</FooterWidgetHeading>
                <ul className="list-items">
                  {[
                    { label: "Privacy Policy", href: "/privacy-policy" },
                    { label: "Refund Policy", href: "/contact" },
                    { label: "Shipping & Return", href: "/contact" },
                    { label: "Terms of use", href: "/contact" },
                    { label: "Discount Offer", href: "/contact" },
                    { label: "Best Seller", href: "/contact" },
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
                      <img src="/assets/img/logo/khalilbiriyani.svg" alt="KhalilBiriyani" />
                    </Link>
                  </div>
                  <p className="text">
                    We believe it has the power to do amazing things.
                  </p>
                  <h2>
                    <a href="tel:+17189044450">+1 718-904 4450</a>
                  </h2>
                  <div className="contact-items">
                    <a href="mailto:yordomain@gmial.com">
                      <i className="fa-regular fa-envelope" /> yordomain@gmial.com
                    </a>
                  </div>
                  <div className="contact-items">
                    <p>
                      <i className="fa-solid fa-magnifying-glass" />
                      4517 Washington Ave. Manch ester, Kentucky 39495
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-2 col-xl-3 col-lg-3 ps-xl-5 col-md-6 col-sm-6 col-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="footer-widget-items">
                <FooterWidgetHeading>Our Products</FooterWidgetHeading>
                <ul className="list-items">
                  {products.map((product, index) => (
                    <li key={`${product}-${index}`}>
                      <Link href="/shop">
                        <i className="fa-solid fa-chevron-right" /> {product}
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
            <p>Copyright © 2026 All Rights Reserved.</p>
            <div className="app-image">
              <img src="/assets/img/home-3/app.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </footer>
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
