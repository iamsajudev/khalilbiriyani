import Link from "next/link";

export default function Index3BestDelivery() {
  return (
    <section className={"best-delivery-section-3 fix section-padding"}>
      <div className={"container"}>
        <div className={"best-delivery-wrapper-3"}>
          <div className={"chili float-bob-y"}>
            <img src={"/assets/img/home-3/chili-3.png"} alt={"img"} />
          </div>
          <div className={"frame-shape float-bob-y"}>
            <img src={"/assets/img/home-3/frame.png"} alt={"img"} />
          </div>
          <div className={"row g-4 align-items-center"}>
            <div className={"col-lg-6"}>
              <div className={"best-delivery-content"}>
                <div className={"section-title mb-0"}>
                  <span className={"sub-title tz-sub-tilte tz-sub-anim tx-subTitle"}>
                    Best Delivery
                  </span>
                  <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
                     Choose what you want, select a pick up time 
                  </h2>
                  <div className={"sec-line mt-3"}>
                    <img src={"/assets/img/home-1/sec-line.png"} alt={"img"} />
                  </div>
                </div>
                <p className={"text wow fadeInUp"} data-wow-delay={".3s"}>
                   As well known and we are very busy all days advice you. advice you to call us of before arriving, so we can guarantee your seat. 
                </p>
                <Link href={"/shop-details"} className={"theme-btn small-btn wow fadeInUp"} data-wow-delay={".5s"}>
                  Order Now 
                  <i className={"fa-solid fa-basket-shopping"} />
                </Link>
              </div>
            </div>
            <div className={"col-lg-6"}>
              <div className={"delevary-bike float-bob-x wow fadeInUp"} data-wow-delay={".3s"}>
                <img src={"/assets/img/home-3/bike.png"} alt={"img"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
