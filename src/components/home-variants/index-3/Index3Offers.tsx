import Link from "next/link";

export default function Index3Offers() {
  return (
    <section className={"food-offer-section-3 sec-bg fix"}>
      <div className={"container"}>
        <div className={"food-offer-wrapper-3"}>
          <div className={"row g-4"}>
            <div className={"col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".3s"}>
              <div className={"food-offer-banner bg-cover"} style={{"backgroundImage": "url('/assets/img/home-3/special-bg.jpg')"}}>
                <div className={"special-thumb"}>
                  <img src={"/assets/img/home-3/special-1.png"} alt={"img"} />
                </div>
                <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                  Order Now 
                  <i className={"fa-solid fa-basket-shopping"} />
                </Link>
                <div className={"food-img"}>
                  <img src={"/assets/img/home-3/burger-3.png"} alt={"img"} />
                </div>
              </div>
            </div>
            <div className={"col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".5s"}>
              <div className={"food-offer-banner bg-cover"} style={{"backgroundImage": "url('/assets/img/home-3/special-bg-2.jpg')"}}>
                <div className={"special-thumb"}>
                  <img src={"/assets/img/home-3/special-2.png"} alt={"img"} />
                </div>
                <div className={"info-items"}>
                  <p>
                    24/7 Support center
                  </p>
                  <a href={"tel:+1718-9044450"} className={"number"}>
                    +1 718-904-4450
                  </a>
                </div>
                <div className={"food-img style-2"}>
                  <img src={"/assets/img/home-3/pizza-3.png"} alt={"img"} />
                </div>
              </div>
            </div>
            <div className={"col-xl-4 col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={".7s"}>
              <div className={"food-offer-banner bg-cover"} style={{"backgroundImage": "url('/assets/img/home-3/special-bg-3.jpg')"}}>
                <div className={"shape"}>
                  <img src={"/assets/img/home-3/leaf-8.png"} alt={"img"} />
                </div>
                <div className={"info-cont"}>
                  <h2>
                    Special 
                    <br />
                     Biryani
                  </h2>
                  <p>
                    PHENOMENON TASTE
                  </p>
                  <h3>
                    $19-$39
                  </h3>
                </div>
                <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                  Order Now 
                  <i className={"fa-solid fa-basket-shopping"} />
                </Link>
                <div className={"food-img style-2"}>
                  <img src={"/assets/img/home-3/rice.png"} alt={"img"} />
                </div>
              </div>
            </div>
            <div className={"col-xl-12"}>
              <div className={"hot-pizza-image hero-ptb image-distortion p-relative z-index-1"} data-background={"/assets/img/home-3/food-bg-2.jpg"} style={{ backgroundImage: "url(/assets/img/home-3/food-bg-2.jpg)" }}>
                <div className={"food-content"}>
                  <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
                    Hot &amp; 
                    <br />
                    <span>
                      Delicious
                    </span>
                    <br />
                     Burger
                  </h2>
                  <Link href={"/shop-details"} className={"circle-box"}>
                    <span>
                      <img src={"/assets/img/home-3/icon/09.svg"} alt={"img"} />
                    </span>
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
