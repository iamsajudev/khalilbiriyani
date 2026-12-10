import Link from "next/link";

export default function NewsSection() {
  return (
    <section className={"news-section-9 section-padding pb-0 fix"}>
      <div className={"top-shape d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/news-top.png"} alt={""} />
      </div>
      <div className={"shape-1 d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/news-shape-1.png"} alt={""} />
      </div>
      <div className={"shape-2 d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/news-shape-2.png"} alt={""} />
      </div>
      <div className={"shape-3 d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/news-shape-3.png"} alt={""} />
      </div>
      <div className={"shape-4 d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/news-shape-4.png"} alt={""} />
      </div>
      <div className={"container"}>
        <div className={"section-title text-center style-9"}>
          <span className={"sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle"}>
            <span>
              {"Food & Flavor "}
            </span>
            {"Insights"}
          </span>
          <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
            {"Explore Our "}
            <span>
              {"Latest Blogs"}
            </span>
          </h2>
          <p>
            {"Explore our latest articles featuring food trends, restaurant highlights, expert dining tips, and "}
            <br />
            {" delicious inspirations. Stay informed with fresh content designed."}
          </p>
        </div>
        <div className={"swiper news-slider-9"}>
          <div className={"swiper-wrapper"}>
            <div className={"swiper-slide wow fadeInUp"} data-wow-delay={".3s"}>
              <div className={"news-box-items-9"}>
                <div className={"news-thumb"}>
                  <img src={"/assets/img/home-9/news-01.png"} alt={""} />
                </div>
                <div className={"news-content"}>
                  <div className={"news-shape"}>
                    <img src={"/assets/img/home-9/news-shape.png"} alt={""} />
                  </div>
                  <div className={"top-area"}>
                    <span>
                      {"Burger Collection"}
                    </span>
                    <div className={"comment"}>
                      <i className={"fa-etch fa-solid fa-comment"} />
                      {"216 Comments"}
                    </div>
                  </div>
                  <h3>
                    <Link href={"/news-details"}>
                      {"Top HamBurgers To Try"}
                    </Link>
                  </h3>
                  <div className={"news-info-items"}>
                    <div className={"info-item"}>
                      <div className={"image"}>
                        <img src={"/assets/img/home-9/client-1.png"} alt={""} />
                      </div>
                      <div className={"content"}>
                        <span>
                          {"Cody Fisher"}
                        </span>
                        <p>
                          {"Admin Panel"}
                        </p>
                      </div>
                    </div>
                    <Link href={"/news-details"} className={"link-btn"}>
                      <span className={"text"}>
                        <span className={"text-default"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                        {" "}
                        <span className={"text-hover"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                      </span>
                    </Link>
                  </div>
                  <div className={"date-badge"}>
                    <div className={"date-badge__top"}>
                      <span className={"date-badge__day"}>
                        {"15"}
                      </span>
                      {" "}
                      <span className={"date-badge__month"}>
                        {"AUG"}
                      </span>
                    </div>
                    <div className={"date-badge__year"}>
                      <span>
                        {"2026"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"swiper-slide wow fadeInUp"} data-wow-delay={".5s"}>
              <div className={"news-box-items-9"}>
                <div className={"news-thumb"}>
                  <img src={"/assets/img/home-9/news-02.png"} alt={""} />
                </div>
                <div className={"news-content"}>
                  <div className={"news-shape"}>
                    <img src={"/assets/img/home-9/news-shape.png"} alt={""} />
                  </div>
                  <div className={"top-area"}>
                    <span>
                      {"Testy Recipes"}
                    </span>
                    <div className={"comment"}>
                      <i className={"fa-etch fa-solid fa-comment"} />
                      {"216 Comments"}
                    </div>
                  </div>
                  <h3>
                    <Link href={"/news-details"}>
                      {"Fresh Flavors This Season"}
                    </Link>
                  </h3>
                  <div className={"news-info-items"}>
                    <div className={"info-item"}>
                      <div className={"image"}>
                        <img src={"/assets/img/home-9/client-2.png"} alt={""} />
                      </div>
                      <div className={"content"}>
                        <span>
                          {"Ronald Richards"}
                        </span>
                        <p>
                          {"News Reporter"}
                        </p>
                      </div>
                    </div>
                    <Link href={"/news-details"} className={"link-btn"}>
                      <span className={"text"}>
                        <span className={"text-default"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                        {" "}
                        <span className={"text-hover"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                      </span>
                    </Link>
                  </div>
                  <div className={"date-badge"}>
                    <div className={"date-badge__top"}>
                      <span className={"date-badge__day"}>
                        {"15"}
                      </span>
                      {" "}
                      <span className={"date-badge__month"}>
                        {"AUG"}
                      </span>
                    </div>
                    <div className={"date-badge__year"}>
                      <span>
                        {"2026"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"swiper-slide wow fadeInUp"} data-wow-delay={".3s"}>
              <div className={"news-box-items-9"}>
                <div className={"news-thumb"}>
                  <img src={"/assets/img/home-9/news-01.png"} alt={""} />
                </div>
                <div className={"news-content"}>
                  <div className={"news-shape"}>
                    <img src={"/assets/img/home-9/news-shape.png"} alt={""} />
                  </div>
                  <div className={"top-area"}>
                    <span>
                      {"Burger Collection"}
                    </span>
                    <div className={"comment"}>
                      <i className={"fa-etch fa-solid fa-comment"} />
                      {"216 Comments"}
                    </div>
                  </div>
                  <h3>
                    <Link href={"/news-details"}>
                      {"Top HamBurgers To Try"}
                    </Link>
                  </h3>
                  <div className={"news-info-items"}>
                    <div className={"info-item"}>
                      <div className={"image"}>
                        <img src={"/assets/img/home-9/client-1.png"} alt={""} />
                      </div>
                      <div className={"content"}>
                        <span>
                          {"Cody Fisher"}
                        </span>
                        <p>
                          {"Admin Panel"}
                        </p>
                      </div>
                    </div>
                    <Link href={"/news-details"} className={"link-btn"}>
                      <span className={"text"}>
                        <span className={"text-default"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                        {" "}
                        <span className={"text-hover"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                      </span>
                    </Link>
                  </div>
                  <div className={"date-badge"}>
                    <div className={"date-badge__top"}>
                      <span className={"date-badge__day"}>
                        {"15"}
                      </span>
                      {" "}
                      <span className={"date-badge__month"}>
                        {"AUG"}
                      </span>
                    </div>
                    <div className={"date-badge__year"}>
                      <span>
                        {"2026"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"swiper-slide wow fadeInUp"} data-wow-delay={".5s"}>
              <div className={"news-box-items-9"}>
                <div className={"news-thumb"}>
                  <img src={"/assets/img/home-9/news-02.png"} alt={""} />
                </div>
                <div className={"news-content"}>
                  <div className={"news-shape"}>
                    <img src={"/assets/img/home-9/news-shape.png"} alt={""} />
                  </div>
                  <div className={"top-area"}>
                    <span>
                      {"Testy Recipes"}
                    </span>
                    <div className={"comment"}>
                      <i className={"fa-etch fa-solid fa-comment"} />
                      {"216 Comments"}
                    </div>
                  </div>
                  <h3>
                    <Link href={"/news-details"}>
                      {"Fresh Flavors This Season"}
                    </Link>
                  </h3>
                  <div className={"news-info-items"}>
                    <div className={"info-item"}>
                      <div className={"image"}>
                        <img src={"/assets/img/home-9/client-2.png"} alt={""} />
                      </div>
                      <div className={"content"}>
                        <span>
                          {"Ronald Richards"}
                        </span>
                        <p>
                          {"News Reporter"}
                        </p>
                      </div>
                    </div>
                    <Link href={"/news-details"} className={"link-btn"}>
                      <span className={"text"}>
                        <span className={"text-default"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                        {" "}
                        <span className={"text-hover"}>
                          {"Read More  "}
                          <i className={"fa-regular fa-arrow-right"} />
                        </span>
                      </span>
                    </Link>
                  </div>
                  <div className={"date-badge"}>
                    <div className={"date-badge__top"}>
                      <span className={"date-badge__day"}>
                        {"15"}
                      </span>
                      {" "}
                      <span className={"date-badge__month"}>
                        {"AUG"}
                      </span>
                    </div>
                    <div className={"date-badge__year"}>
                      <span>
                        {"2026"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"text-center mt-5"}>
            <div className={"swiper-dots text-center"}>
              <div className={"dot2s"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
