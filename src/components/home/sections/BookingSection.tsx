import Link from "next/link";

export default function BookingSection() {
  return (
    <section className={"book-appointment-section-9 section-padding pt-0 fix"}>
      <div className={"bk-shape d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/book-shape-2.png"} alt={""} />
      </div>
      <div className={"bk-shape2 d-none d-xxl-block"}>
        <img src={"/assets/img/home-9/book-shape-3.png"} alt={""} />
      </div>
      <div className={"container"}>
        <div className={"book-appointment-wrapper-9"}>
          <div className={"top-shape"}>
            <img src={"/assets/img/home-9/book-shape.png"} alt={"img"} />
          </div>
          <div className={"top-shape-2"}>
            <img src={"/assets/img/home-9/vector.png"} alt={"img"} />
          </div>
          <div className={"row g-0"}>
            <div className={"col-xl-4"}>
              <div className={"contact-bg-box-area"}>
                <div className={"bg-image"}>
                  <img src={"/assets/img/home-9/contact-bg.jpg"} alt={""} />
                </div>
                <div className={"contact-info-area"}>
                  <div className={"icon"}>
                    <img src={"/assets/img/home-9/clock.png"} alt={""} />
                  </div>
                  <div className={"time-text"}>
                    {"Service Time"}
                  </div>
                  <ul>
                    <li>
                      <span>
                        {"09:30 AM - 20:30 PM"}
                      </span>
                      {" "}
                      <span>
                        {"Saturday to Thursday"}
                      </span>
                    </li>
                    <li>
                      <span>
                        {"02:30 AM - 19:00 PM"}
                      </span>
                      {" "}
                      <span>
                        {"Friday"}
                      </span>
                    </li>
                  </ul>
                  <Link href={"/contact"} className={"theme-btn"}>
                    {"Get Direction "}
                    <i className={"fa-light fa-arrow-up-right"} />
                  </Link>
                </div>
              </div>
            </div>
            <div className={"col-xl-8"}>
              <div className={"book-appointment-box"}>
                <div className={"section-title style-9"}>
                  <span className={"sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle"}>
                    <span>
                      {"Book Appointment"}
                    </span>
                  </span>
                  <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
                    {"Book Your Visit"}
                  </h2>
                </div>
                <form action={"https://wowtheme7.com/tf/foodies/contact.php"} id={"contact-form"} className={"contact-form-box"}>
                  <div className={"row g-4 align-items-center"}>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Name"}
                        </span>
                        {" "}
                        <input type={"text"} placeholder={"Enter Your Name..."} />
                      </div>
                    </div>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Phone"}
                        </span>
                        {" "}
                        <input type={"text"} placeholder={"Enter Your Number..."} />
                      </div>
                    </div>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Restaurant Type"}
                        </span>
                        <div className={"form"}>
                          <select className={"single-select w-100"}>
                            <option>
                              {"Burger King"}
                            </option>
                            <option>
                              {"Burger King"}
                            </option>
                            <option>
                              {"Burger King"}
                            </option>
                            <option>
                              {"Burger King"}
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Food Categories"}
                        </span>
                        <div className={"form"}>
                          <select className={"single-select w-100"}>
                            <option>
                              {"Burger"}
                            </option>
                            <option>
                              {"Pizza"}
                            </option>
                            <option>
                              {"Chiken"}
                            </option>
                            <option>
                              {"Pasta"}
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Preferred Date"}
                        </span>
                        {" "}
                        <input type={"date"} aria-label={"Select date"} />
                      </div>
                    </div>
                    <div className={"col-lg-4 col-md-6"}>
                      <div className={"form-clt"}>
                        <span>
                          {"Address"}
                        </span>
                        {" "}
                        <input type={"text"} placeholder={"Enter Your address..."} />
                      </div>
                    </div>
                    <div className={"col-lg-6"}>
                      <button type={"submit"} className={"theme-btn"}>
                        {"Make Order Now"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
