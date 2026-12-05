import Link from "next/link";

export default function Index3Footer() {
  return (
    <footer className={"footer-section style-3 p-relative z-index-1 pb-0 footer-fix-padding-3"}>
      <div className={"ripple-image ripples position-absolute w-100 h-100 top-0 start-0 z-0"}>
        <img src={"/assets/img/home-3/footer-bg.jpg"} alt={"shape"} />
      </div>
      <div className={"top-shape"}>
        <img src={"/assets/img/home-3/footer-shape-5.png"} alt={"img"} />
      </div>
      <div className={"chili-shape float-bob-y"}>
        <img src={"/assets/img/home-3/chili-4.png"} alt={"img"} />
      </div>
      <div className={"tomato-shape float-bob-y"}>
        <img src={"/assets/img/home-3/tomato-4.png"} alt={"img"} />
      </div>
      <div className={"bottom-shape float-bob-y"}>
        <img src={"/assets/img/home-3/footer-shape-4.png"} alt={"img"} />
      </div>
      <div className={"left-shape"}>
        <img src={"/assets/img/home-3/footer-shape-1.png"} alt={"img"} />
      </div>
      <div className={"right-shape"}>
        <img src={"/assets/img/home-3/footer-shape-3.png"} alt={"img"} />
      </div>
      <div className={"leaf-shape float-bob-x"}>
        <img src={"/assets/img/home-3/leaf-9.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"footer-top-items-3"}>
          <div className={"footer-left wow fadeInUp animated"} data-wow-delay={".3s"}>
            <div className={"footer-logo"}>
              <Link href={"/"}>
                <img src={"/assets/img/logo/khalilbiriyani.svg"} alt={"KhalilBiriyani"} />
              </Link>
            </div>
            <div className={"footer-contentt"}>
              <h2>
                 Subscribe to get exclusive offers, 
                <br />
                 discounts, tips &amp; updates. 
              </h2>
              <form action={"#"}>
                <div className={"form-clt"}>
                  <input type={"text"} name={"email"} id={"email"} placeholder={"Enter email"} />
                  <button type={"submit"} className={"theme-btn"}>
                     Subscribe 
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className={"footer-right wow fadeInUp animated"} data-wow-delay={".5s"}>
            <h2>
              Download our app
            </h2>
            <p>
              Download and discount 10% of first your first order
            </p>
            <div className={"app-item"}>
              <img src={"/assets/img/home-3/apple.png"} alt={"img"} />
              <img src={"/assets/img/home-3/pay.png"} alt={"img"} />
            </div>
          </div>
        </div>
        <div className={"footer-widget-wrapper"}>
          <div className={"row"}>
            <div className={"col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".2s"}>
              <div className={"footer-widget-items"}>
                <div className={"widget-head"}>
                  <span className={"widget-title"}>
                    Opening Hours
                  </span>
                  <div className={"dashed"} />
                </div>
                <ul className={"opening-hours-list"}>
                  <li>
                     Monday : 10.00am - 05.00pm 
                  </li>
                  <li>
                     Tuesday : 10.20am - 05.30pm 
                  </li>
                  <li>
                     Wednesday : 10.30am - 05.50pm 
                  </li>
                  <li>
                     Thursday : 11.00am - 07.10pm 
                  </li>
                  <li>
                     Friday : 
                    <span>
                      Closed
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className={"col-xl-3 col-lg-4 ps-xl-5 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".4s"}>
              <div className={"footer-widget-items"}>
                <div className={"widget-head"}>
                  <span className={"widget-title"}>
                    Our Products
                  </span>
                  <div className={"dashed"} />
                </div>
                <ul className={"list-items"}>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       BBQ Pizza TinTin 
                    </Link>
                  </li>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       Burger Kingo 
                    </Link>
                  </li>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       Chicken Sandwich 
                    </Link>
                  </li>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       Chocolate Donuts 
                    </Link>
                  </li>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       BBQ Pizza TinTin 
                    </Link>
                  </li>
                  <li>
                    <Link href={"/shop"}>
                      <i className={"fa-solid fa-chevron-right"} />
                       French Fries 
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className={"col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".6s"}>
              <div className={"footer-widget-items"}>
                <div className={"widget-head"}>
                  <span className={"widget-title"}>
                    Recent Posts
                  </span>
                  <div className={"dashed"} />
                </div>
                <ul className={"recent-items"}>
                  <li>
                    <div className={"thumb"}>
                      <img src={"/assets/img/home-3/footer-1.jpg"} alt={"img"} />
                    </div>
                    <div className={"content"}>
                      <span>
                        12 June, 2026
                      </span>
                      <Link href={"/news-details"} className={"recent-title"}>
                        Top Fast Food Items Everyone Loves to Eat
                      </Link>
                    </div>
                  </li>
                  <li>
                    <div className={"thumb"}>
                      <img src={"/assets/img/home-3/footer-2.jpg"} alt={"img"} />
                    </div>
                    <div className={"content"}>
                      <span>
                        12 June, 2026
                      </span>
                      <Link href={"/news-details"} className={"recent-title"}>
                        Best Street Should Try This Weekend
                      </Link>
                    </div>
                  </li>
                  <li>
                    <div className={"thumb"}>
                      <img src={"/assets/img/home-3/footer-3.jpg"} alt={"img"} />
                    </div>
                    <div className={"content"}>
                      <span>
                        12 June, 2026
                      </span>
                      <Link href={"/news-details"} className={"recent-title"}>
                        Why Fast Food Is Around the World
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className={"col-xl-3 col-lg-4 ps-xl-5 col-md-6 col-sm-6 wow fadeInUp"} data-wow-delay={".8s"}>
              <div className={"footer-widget-items"}>
                <div className={"widget-head"}>
                  <span className={"widget-title"}>
                    Contact Us
                  </span>
                  <div className={"dashed"} />
                </div>
                <div className={"footer-content"}>
                  <p className={"text"}>
                     At KhalilBiriyani, we serve freshly prepared meals with care. Contact us for your order.
                  </p>
                  <div className={"contact-items"}>
                    <a href={"mailto:yordomain@gmial.com"}>
                      <i className={"fa-regular fa-envelope"} />
                       yordomain@gmial.com
                    </a>
                  </div>
                  <div className={"contact-items"}>
                    <p>
                      <i className={"fa-sharp fa-regular fa-location-dot"} />
                       2702 Memory Lane Chicago, IL 60605 New York, USA 
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"footer-bottom style-3"}>
        <div className={"container"}>
          <div className={"footer-bottom-wrapper"}>
            <p>
               Copyright © 2026 All Rights Reserved. 
            </p>
            <div className={"app-image"}>
              <img src={"/assets/img/home-3/app.png"} alt={"img"} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
