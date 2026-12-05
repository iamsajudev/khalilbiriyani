import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { catalogProducts } from "@/components/shop/products";

const socialIcons: Record<string, string> = {
  Facebook: "fa-brands fa-facebook-f",
  TikTok: "fa-brands fa-tiktok",
  Instagram: "fa-brands fa-instagram",
};

function FooterHeading({ children }: { children: string }) {
  return (
    <div className="widget-head">
      <span className="widget-title">{children}</span>
      <div className="dashed" />
    </div>
  );
}

export default function Index3Footer() {
  return (
    <footer className="footer-section style-3 p-relative z-index-1 pb-0 footer-fix-padding-3">
      <div className="ripple-image ripples position-absolute w-100 h-100 top-0 start-0 z-0">
        <img src="/assets/img/home-3/footer-bg.jpg" alt="" />
      </div>
      <div className="top-shape">
        <img src="/assets/img/home-3/footer-shape-5.png" alt="" />
      </div>
      <div className="chili-shape float-bob-y">
        <img src="/assets/img/home-3/chili-4.png" alt="" />
      </div>
      <div className="tomato-shape float-bob-y">
        <img src="/assets/img/home-3/tomato-4.png" alt="" />
      </div>
      <div className="bottom-shape float-bob-y">
        <img src="/assets/img/home-3/footer-shape-4.png" alt="" />
      </div>
      <div className="left-shape">
        <img src="/assets/img/home-3/footer-shape-1.png" alt="" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/home-3/footer-shape-3.png" alt="" />
      </div>
      <div className="leaf-shape float-bob-x">
        <img src="/assets/img/home-3/leaf-9.png" alt="" />
      </div>
      <div className="container">
        <div className="footer-top-items-3">
          <div className="footer-left">
            <div className="footer-logo">
              <Link href="/" aria-label={mockData.company.name}>
                <img className="w-30"
                  src="/assets/img/logo/mainlogo.svg"
                  alt={mockData.company.name}
                />
              </Link>
            </div>
            <div className="footer-contentt">
              <h2>
                Share authentic Bangladeshi flavors at your next gathering.
              </h2>
              <a
                href={mockData.company.cateringUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn"
              >
                Catering information
                <i className="fa-regular fa-arrow-right" />
              </a>
            </div>
          </div>
          <div className="footer-right">
            <h2>Order online</h2>
            <p>
              View current ordering options on the official Khalil Biryani
              House website.
            </p>
            <a
              href={mockData.company.orderUrl}
              target="_blank"
              rel="noreferrer"
              className="theme-btn small-btn"
            >
              Open official ordering
              <i className="fa-regular fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="footer-widget-wrapper">
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <FooterHeading>Call &amp; order</FooterHeading>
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
                  <li>Call to confirm current availability.</li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 ps-xl-5 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <FooterHeading>Menu highlights</FooterHeading>
                <ul className="list-items">
                  {catalogProducts.slice(0, 5).map((product) => (
                    <li key={product.id}>
                      <Link href={`/shop-details?product=${product.id}`}>
                        <i className="fa-solid fa-chevron-right" />
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <FooterHeading>Explore</FooterHeading>
                <ul className="list-items">
                  <li><Link href="/about">About us</Link></li>
                  <li><Link href="/menu">Our menu</Link></li>
                  <li><Link href="/contact">Contact us</Link></li>
                  <li><Link href="/shop-cart">Your cart</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 ps-xl-5 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <FooterHeading>Contact us</FooterHeading>
                <div className="footer-content">
                  <p className="text">{mockData.company.description}</p>
                  <div className="contact-items">
                    <a href={`tel:${mockData.company.phone}`}>
                      <i className="fa-regular fa-phone" />
                      {mockData.company.phoneDisplay}
                    </a>
                  </div>
                  <div className="social-icon d-flex align-items-center mt-3">
                    {mockData.company.socialLinks.map((socialLink) => (
                      <a
                        key={socialLink.name}
                        href={socialLink.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={socialLink.name}
                      >
                        <i className={socialIcons[socialLink.name]} />
                      </a>
                    ))}
                  </div>
                </div>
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
  );
}
