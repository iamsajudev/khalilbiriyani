import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-section p-relative footer-fix-padding-2 z-index-1">
      <div className="ripple-image ripples position-absolute w-100 h-100 top-0 start-0 z-0">
        <img src="/assets/img/home-1/footer-bg.jpg" alt="" />
      </div>
      <div className="footer-top-shape d-none d-xl-block">
        <img src="/assets/img/home-1/footer-top-shape.png" alt="" />
      </div>
      <div className="shape-1 float-bob-y d-none d-xl-block">
        <img src="/assets/img/home-1/footer-shape-1.png" alt="" />
      </div>
      <div className="shape-2 d-none d-xl-block">
        <img src="/assets/img/home-1/footer-shape-2.png" alt="" />
      </div>
      <div className="shape-3 d-none d-xl-block">
        <img src="/assets/img/home-1/footer-shape-3.png" alt="" />
      </div>
      <div className="shape-4 float-bob-x d-none d-xl-block">
        <img src="/assets/img/home-1/footer-shape-4.png" alt="" />
      </div>
      <div className="shape-5 float-bob-y d-none d-xl-block">
        <img src="/assets/img/home-1/footer-shape-5.png" alt="" />
      </div>
      <div className="container">
        <div className="footer-top-wrapper">
          <Link href="/" className="footer-logo">
            <img src="/assets/img/logo/mainlogo.svg" className="w-30" alt="KhalilBiriyani" />
          </Link>
          <div className="content">
            <span>NEWSLETTER</span>
            <p>Sign up to our mailing list to benefit from new discounts and campaigns</p>
          </div>
          <form action="#">
            <input type="text" placeholder="Enter your email" />
            <button className="email-btn" type="submit">Subscribe</button>
          </form>
        </div>
        <div className="footer-widget-wrapper">
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <span className="widget-title">Opening Hours</span>
                  <div className="dashed" />
                </div>
                <ul className="opening-hours-list">
                  <li>Monday : 10.00am - 05.00pm</li>
                  <li>Tuesday : 10.20am - 05.30pm</li>
                  <li>Wednesday : 10.30am - 05.50pm</li>
                  <li>Thursday : 11.00am - 07.10pm</li>
                  <li>Friday : <span>Closed</span></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 ps-xl-5 col-lg-4 col-md-6 col-sm-6">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <span className="widget-title">Our Products</span>
                  <div className="dashed" />
                </div>
                <ul className="list-items">
                  {[
                    "BBQ Pizza TinTin",
                    "Burger Kingo",
                    "Chicken Sandwich",
                    "Chocolate Donuts",
                    "BBQ Pizza TinTin",
                    "French Fries",
                  ].map((product, index) => (
                    <li key={`${product}-${index}`}>
                      <Link href="/shop">
                        <i className="fa-solid fa-chevron-right" /> {product}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <span className="widget-title">Recent Posts</span>
                  <div className="dashed" />
                </div>
                <ul className="recent-items">
                  {[
                    ["recent-image1.jpg", "Top Fast Food Items Everyone Loves to Eat"],
                    ["recent-image2.jpg", "Best Street Should Try This Weekend"],
                    ["recent-image3.jpg", "Why Fast Food Is Around the World"],
                  ].map(([image, title]) => (
                    <li key={image}>
                      <div className="thumb">
                        <img src={`/assets/img/home-1/${image}`} alt="" />
                      </div>
                      <div className="content">
                        <span>12 June, 2026</span>
                        <Link href="/news-details" className="recent-title">{title}</Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-3 ps-xl-5 col-lg-4 col-md-6">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <span className="widget-title">Contact Us</span>
                  <div className="dashed" />
                </div>
                <div className="footer-content">
                  <p className="text">
                    At KhalilBiriyani, we serve freshly prepared meals with care. Contact us for your order.
                  </p>
                  <div className="contact-items">
                    <Link href="mailto:yordomain@gmial.com">
                      <i className="fa-regular fa-envelope" /> yordomain@gmial.com
                    </Link>
                  </div>
                  <div className="contact-items">
                    <p>
                      <i className="fa-sharp fa-regular fa-location-dot" />
                      2702 Memory Lane Chicago, IL 60605 New York, USA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-wrapper">
            <p>Copyright © 2026 All Rights Reserved.</p>
            <div className="social-icon d-flex align-items-center">
              <Link href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></Link>
              <Link href="#" aria-label="Twitter"><i className="fab fa-twitter" /></Link>
              <Link href="#" aria-label="Vimeo"><i className="fab fa-vimeo-v" /></Link>
              <Link href="#" aria-label="Pinterest"><i className="fab fa-pinterest-p" /></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
