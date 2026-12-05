import Link from "next/link";

export default function Index3WhyChooseUs() {
  return (
    <section className={"why-choose-us-section-3 section-padding"}>
      <div className={"top-shape"}>
        <img src={"/assets/img/home-3/overlay-2.png"} alt={"img"} />
      </div>
      <div className={"text-shape"}>
        <img src={"/assets/img/home-3/shape-4.png"} alt={"img"} />
      </div>
      <div className={"frame-shape float-bob-y"}>
        <img src={"/assets/img/home-3/bread-3.png"} alt={"img"} />
      </div>
      <div className={"frame-shape-2 float-bob-y"}>
        <img src={"/assets/img/home-3/bread-2.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"why-choose-us-wrapper-3"}>
          <div className={"row g-4 align-items-center"}>
            <div className={"col-lg-5 wow fadeInUp"} data-wow-delay={".3s"}>
              <div className={"burger-image"}>
                <img src={"/assets/img/home-3/pizza-2.png"} alt={"img"} />
                <div className={"choose-box"}>
                  <div className={"icon-image"}>
                    <img src={"/assets/img/home-3/icon-bg.png"} alt={"img"} />
                    <div className={"icon"}>
                      <img src={"/assets/img/home-3/icon/08.svg"} alt={"img"} />
                    </div>
                  </div>
                  <div className={"content"}>
                    <h2>
                      <span className={"count"}>
                        56
                      </span>
                      +
                    </h2>
                    <p>
                       Years Experience 
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className={"col-lg-7"}>
              <div className={"choose-us-content"}>
                <div className={"section-title mb-0"}>
                  <span className={"sub-title tz-sub-tilte tz-sub-anim tx-subTitle"}>
                    Best Food Menu
                  </span>
                  <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
                     Where quality food meet Excellent service. 
                  </h2>
                  <div className={"sec-line mt-3 mb-4"}>
                    <img src={"/assets/img/home-1/sec-line.png"} alt={"img"} />
                  </div>
                </div>
                <p className={"text wow fadeInUp"} data-wow-delay={".3s"}>
                   KhalilBiriyani welcomes every guest with freshly prepared meals, bold flavors, and warm hospitality.
                </p>
                <p className={"text wow fadeInUp"} data-wow-delay={".5s"}>
                   From our signature biryani to guest favorites, every dish is made to bring people together around the table.
                </p>
                <div className={"choose-button wow fadeInUp"} data-wow-delay={".7s"}>
                  <Link href={"/contact"} className={"theme-btn small-btn"}>
                    Reserve Table 
                    <i className={"fa-regular fa-arrow-up-right"} />
                  </Link>
                  <div className={"content"}>
                    <span>
                      Call to ask any question
                    </span>
                    <h3>
                      <a href={"tel:+126493693"}>
                        +12 6493 693
                      </a>
                    </h3>
                  </div>
                </div>
                <div className={"circle-progress-bar-wrapper"}>
                  <div className={"single-circle-bar wow fadeInUp"} data-wow-delay={".3s"}>
                    <div className={"single-circle-bar"}>
                      <div className={"circle-progress"} data-percent={"85"}>
                        <svg viewBox={"0 0 120 120"}>
                          <circle className={"bg"} cx={"60"} cy={"60"} r={"54"} />
                          <circle className={"progress"} cx={"60"} cy={"60"} r={"54"} />
                        </svg>
                        <div className={"value"}>
                          0%
                        </div>
                      </div>
                    </div>
                    <div className={"content"}>
                      <h4>
                         Average increase in 
                        <br />
                         sales for our clients 
                      </h4>
                    </div>
                  </div>
                  <div className={"single-circle-bar wow fadeInUp"} data-wow-delay={".5s"}>
                    <div className={"single-circle-bar"}>
                      <div className={"circle-progress"} data-percent={"75"}>
                        <svg viewBox={"0 0 120 120"}>
                          <circle className={"bg"} cx={"60"} cy={"60"} r={"54"} />
                          <circle className={"progress"} cx={"60"} cy={"60"} r={"54"} />
                        </svg>
                        <div className={"value"}>
                          0%
                        </div>
                      </div>
                    </div>
                    <div className={"content"}>
                      <h4>
                         Google and Facebook- 
                        <br />
                         certified team 
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"marquee-section fix"}>
        <div className={"mycustom-marque"}>
          <div className={"scrolling-wrap"}>
            <div className={"comm"}>
              <div />
              <div className={"cmn-textslide"}>
                Gardening Service
              </div>
              <div className={"cmn-textslide"}>
                Professional Service
              </div>
            </div>
            <div className={"comm"}>
              <div />
              <div className={"cmn-textslide"}>
                Gardening Service
              </div>
              <div className={"cmn-textslide"}>
                Professional Service
              </div>
            </div>
            <div className={"comm"}>
              <div />
              <div className={"cmn-textslide"}>
                Gardening Service
              </div>
              <div className={"cmn-textslide"}>
                Professional Service
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
