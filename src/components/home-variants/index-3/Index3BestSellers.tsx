import Link from "next/link";

export default function Index3BestSellers() {
  return (
    <section className={"shop-category-section fix section-padding pt-0"}>
      <div className={"lef-shape float-bob-y"}>
        <img src={"/assets/img/home-3/riche-shape.png"} alt={"img"} />
      </div>
      <div className={"right-shapee float-bob-y"}>
        <img src={"/assets/img/home-3/leaf-8.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"section-title text-center"}>
          <span className={"sub-title tz-sub-tilte tz-sub-anim tx-subTitle"}>
            Best Food Menu
          </span>
          <h2 className={"tx-title sec_title tz-itm-title tz-itm-anim"}>
             Our Best Selling Food 
          </h2>
          <div className={"sec-line mt-3 mb-4"}>
            <img src={"/assets/img/home-1/sec-line.png"} alt={"img"} />
          </div>
        </div>
        <div className={"row"}>
          <div className={"col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".2s"}>
            <div className={"shop-category-items style-category"}>
              <div className={"shape-img"}>
                <img src={"/assets/img/home-1/shape-1.png"} alt={"img"} />
              </div>
              <div className={"shape"}>
                <svg width={"292"} height={"162"} viewBox={"0 0 292 162"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                  <path d={"M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"} fill={"#F4F1EA"} />
                </svg>
              </div>
              <div className={"thumb"}>
                <img src={"/assets/img/home-3/f-5.png"} alt={"img"} />
              </div>
              <div className={"content"}>
                <div className={"star"}>
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-light fa-star"} />
                </div>
                <h3 className={"title"}>
                  <Link href={"/shop-details"}>
                    Classic Chicken Tacos
                  </Link>
                </h3>
                <p>
                   Enjoy freshly prepared meals and signature flavors at KhalilBiriyani. 
                </p>
                <div className={"pricing-item"}>
                  <span className={"price"}>
                    $19
                  </span>
                  <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                    Order Now 
                    <i className={"fa-solid fa-basket-shopping"} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".4s"}>
            <div className={"shop-category-items style-category"}>
              <div className={"shape-img"}>
                <img src={"/assets/img/home-1/shape-1.png"} alt={"img"} />
              </div>
              <div className={"shape"}>
                <svg width={"292"} height={"162"} viewBox={"0 0 292 162"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                  <path d={"M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"} fill={"#F4F1EA"} />
                </svg>
              </div>
              <div className={"thumb"}>
                <img src={"/assets/img/home-3/f-6.png"} alt={"img"} />
              </div>
              <div className={"content"}>
                <div className={"star"}>
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-light fa-star"} />
                </div>
                <h3 className={"title"}>
                  <Link href={"/shop-details"}>
                    Crunchy Fish Burger
                  </Link>
                </h3>
                <p>
                   Enjoy freshly prepared meals and signature flavors at KhalilBiriyani. 
                </p>
                <div className={"pricing-item"}>
                  <span className={"price"}>
                    $09
                  </span>
                  <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                    Order Now 
                    <i className={"fa-solid fa-basket-shopping"} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".6s"}>
            <div className={"shop-category-items style-category"}>
              <div className={"shape-img"}>
                <img src={"/assets/img/home-1/shape-1.png"} alt={"img"} />
              </div>
              <div className={"shape"}>
                <svg width={"292"} height={"162"} viewBox={"0 0 292 162"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                  <path d={"M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"} fill={"#F4F1EA"} />
                </svg>
              </div>
              <div className={"thumb"}>
                <img src={"/assets/img/home-3/f-7.png"} alt={"img"} />
              </div>
              <div className={"content"}>
                <div className={"star"}>
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-light fa-star"} />
                </div>
                <h3 className={"title"}>
                  <Link href={"/shop-details"}>
                    Pepperoni Burger
                  </Link>
                </h3>
                <p>
                   Enjoy freshly prepared meals and signature flavors at KhalilBiriyani. 
                </p>
                <div className={"pricing-item"}>
                  <span className={"price"}>
                    $12
                  </span>
                  <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                    Order Now 
                    <i className={"fa-solid fa-basket-shopping"} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".8s"}>
            <div className={"shop-category-items style-category"}>
              <div className={"shape-img"}>
                <img src={"/assets/img/home-1/shape-1.png"} alt={"img"} />
              </div>
              <div className={"shape"}>
                <svg width={"292"} height={"162"} viewBox={"0 0 292 162"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                  <path d={"M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"} fill={"#F4F1EA"} />
                </svg>
              </div>
              <div className={"thumb"}>
                <img src={"/assets/img/home-3/f-8.png"} alt={"img"} />
              </div>
              <div className={"content"}>
                <div className={"star"}>
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-etch fa-solid fa-star"} />
                  <i className={"fa-light fa-star"} />
                </div>
                <h3 className={"title"}>
                  <Link href={"/shop-details"}>
                    Crispy Onion Rings
                  </Link>
                </h3>
                <p>
                   Enjoy freshly prepared meals and signature flavors at KhalilBiriyani. 
                </p>
                <div className={"pricing-item"}>
                  <span className={"price"}>
                    $19
                  </span>
                  <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                    Order Now 
                    <i className={"fa-solid fa-basket-shopping"} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
