import Link from "next/link";

export default function FAQSection() {
  return (
    <section className={"faq-section-9 section-padding pt-0 fix"}>
      <div className={"shape-1"}>
        <img src={"/assets/img/home-9/faq-shape-1.png"} alt={"img"} />
      </div>
      <div className={"shape-2"}>
        <img src={"/assets/img/home-9/faq-shape-2.png"} alt={"img"} />
      </div>
      <div className={"shape-3 float-bob-y"}>
        <img src={"/assets/img/home-9/faq-shape-3.png"} alt={"img"} />
      </div>
      <div className={"shape-4"}>
        <img src={"/assets/img/home-9/faq-shape-4.png"} alt={"img"} />
      </div>
      <div className={"shape-5"}>
        <img src={"/assets/img/home-9/cta-shape-6.png"} alt={"img"} />
      </div>
      <div className={"shape-6"}>
        <img src={"/assets/img/home-9/faq-shape-6.png"} alt={"img"} />
      </div>
      <div className={"shape-7 float-bob-y"}>
        <img src={"/assets/img/home-9/faq-shape-5.png"} alt={"img"} />
      </div>
      <div className={"shape-overlay"}>
        <img src={"/assets/img/home-9/faq-overlay-2.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"faq-wrapper-9"}>
          <div className={"row g-4"}>
            <div className={"col-lg-6"}>
              <div className={"faq-content"}>
                <div className={"section-title mb-0 style-9"}>
                  <span className={"sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle"}>
                    <span>
                      {"Got Questions?"}
                    </span>
                    {"We Have Answers"}
                  </span>
                  <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
                    {"Everything You Need "}
                    <br />
                    {" To Know"}
                  </h2>
                </div>
                <div className={"box wow fadeInUp"} data-wow-delay={".3s"}>
                  <h3>
                    {"Still have a questions?"}
                  </h3>
                  <p>
                    {"Get assistance with food inquiries at our restaurant. We're here to help with questions about our menu, ingredients, & experience."}
                  </p>
                  <Link href={"/contact"} className={"theme-btn"}>
                    {"Contact Support"}
                  </Link>
                </div>
              </div>
            </div>
            <div className={"col-lg-6"}>
              <div className={"grt-faq-content-1"}>
                <ul className={"accordion-box wow fadeInUp"} data-wow-delay={".5s"}>
                  <li className={"accordion block"}>
                    <div className={"acc-btn active"}>
                      {"How do I place an order online?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className={"accordion block active-block"}>
                    <div className={"acc-btn active"}>
                      {"How can I track my food delivery?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content current"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className={"accordion block"}>
                    <div className={"acc-btn active"}>
                      {"What payment methods do you accept?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className={"accordion block"}>
                    <div className={"acc-btn active"}>
                      {"How long does delivery usually take?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className={"accordion block"}>
                    <div className={"acc-btn active"}>
                      {"Can I schedule an order in advance?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className={"accordion block"}>
                    <div className={"acc-btn active"}>
                      {"What do I do if there's an issue with my order?"}
                      <div className={"icon fa-regular fa-plus"} />
                    </div>
                    <div className={"acc-content"}>
                      <div className={"content"}>
                        <div className={"text"}>
                          {"Contact our customer support team immediately, and we will help resolve the issue as quickly as possible. You can track your order in real time through."}
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
