"use client";

import Link from "next/link";
import { useState } from "react";

export default function Index3FoodMenu() {
  const [activeTab, setActiveTab] = useState("Burger");

  return (
    <section className={"food-menu-section-3 section-padding fix"}>
      <div className={"right-shape"}>
        <img src={"/assets/img/home-3/tara-2.png"} alt={"img"} />
      </div>
      <div className={"right-shape-2"}>
        <img src={"/assets/img/home-3/food-shape-6.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"section-title text-center mb-0"}>
          <span className={"sub-title tz-sub-tilte tz-sub-anim tx-subTitle"}>
            Best Food Menu
          </span>
          <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
             Our Best Foods Menus 
          </h2>
          <div className={"sec-line mt-3 mb-4"}>
            <img src={"/assets/img/home-1/sec-line.png"} alt={"img"} />
          </div>
        </div>
        <div className={"best-food-menu-wrapper-3"}>
          <div className={"row g-4"}>
            <div className={"col-xl-3 col-lg-6 col-md-6 order-1 wow fadeInUp"} data-wow-delay={".3s"}>
              <div className={"food-menu-image"}>
                <img src={"/assets/img/home-3/food-menu.jpg"} alt={"img"} />
              </div>
            </div>
            <div className={"col-xl-6 col-12 order-3 order-xl-2"}>
              <div className={"food-menu-mid-item"}>
                <ul className={"nav"} role="tablist">
                  <li className={"nav-item wow fadeInUp"} data-wow-delay={".2s"}>
                       <a
                         id="Burger-tab"
                         href="#Burger"
                         role="tab"
                         aria-controls="Burger"
                         aria-selected={activeTab === "Burger"}
                         onClick={(event) => {
                           event.preventDefault();
                           setActiveTab("Burger");
                         }}
                         className={`nav-link${activeTab === "Burger" ? " active" : ""}`}
                       >
                       Beef Burger 
                    </a>
                  </li>
                  <li className={"nav-item wow fadeInUp"} data-wow-delay={".4s"}>
                       <a
                         id="Pizza-tab"
                         href="#Pizza"
                         role="tab"
                         aria-controls="Pizza"
                         aria-selected={activeTab === "Pizza"}
                         onClick={(event) => {
                           event.preventDefault();
                           setActiveTab("Pizza");
                         }}
                         className={`nav-link${activeTab === "Pizza" ? " active" : ""}`}
                       >
                       Chicken Pizza 
                    </a>
                  </li>
                  <li className={"nav-item wow fadeInUp"} data-wow-delay={".6s"}>
                       <a
                         id="Fresh-tab"
                         href="#Fresh"
                         role="tab"
                         aria-controls="Fresh"
                         aria-selected={activeTab === "Fresh"}
                         onClick={(event) => {
                           event.preventDefault();
                           setActiveTab("Fresh");
                         }}
                         className={`nav-link${activeTab === "Fresh" ? " active" : ""}`}
                       >
                       Fresh Pasta 
                    </a>
                  </li>
                  <li className={"nav-item wow fadeInUp"} data-wow-delay={".6s"}>
                       <a
                         id="Sushi-tab"
                         href="#Sushi"
                         role="tab"
                         aria-controls="Sushi"
                         aria-selected={activeTab === "Sushi"}
                         onClick={(event) => {
                           event.preventDefault();
                           setActiveTab("Sushi");
                         }}
                         className={`nav-link${activeTab === "Sushi" ? " active" : ""}`}
                       >
                       Hot Sushi 
                    </a>
                  </li>
                </ul>
                <div className={"tab-content"}>
                  <div
                       id="Burger"
                       role="tabpanel"
                       aria-labelledby="Burger-tab"
                       className={`tab-pane fade${activeTab === "Burger" ? " show active" : ""}`}
                  >
                    <div className={"food-menu-items-3 wow fadeInUp"} data-wow-delay={".3s"}>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-1.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Chicken Roll
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $25
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-2.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Happy Lunch Combo
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $29
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-3.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Beef Burrito
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $21
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-4.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Classic Chicken Tacos
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $05
                          </span>
                        </div>
                      </div>
                      <div className={"food-button"}>
                        <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                          Reserve Table 
                          <i className={"fa-regular fa-arrow-up-right"} />
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    id="Pizza"
                    role="tabpanel"
                    aria-labelledby="Pizza-tab"
                    className={`tab-pane fade${activeTab === "Pizza" ? " show active" : ""}`}
                  >
                    <div className={"food-menu-items-3"}>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-1.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Chicken Roll
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $25
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-2.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Happy Lunch Combo
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $29
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-3.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Beef Burrito
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $21
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-4.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Classic Chicken Tacos
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $05
                          </span>
                        </div>
                      </div>
                      <div className={"food-button"}>
                        <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                          Reserve Table 
                          <i className={"fa-regular fa-arrow-up-right"} />
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    id="Fresh"
                    role="tabpanel"
                    aria-labelledby="Fresh-tab"
                    className={`tab-pane fade${activeTab === "Fresh" ? " show active" : ""}`}
                  >
                    <div className={"food-menu-items-3"}>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-1.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Chicken Roll
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $25
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-2.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Happy Lunch Combo
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $29
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-3.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Beef Burrito
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $21
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-4.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Classic Chicken Tacos
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $05
                          </span>
                        </div>
                      </div>
                      <div className={"food-button"}>
                        <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                          Reserve Table 
                          <i className={"fa-regular fa-arrow-up-right"} />
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div
                    id="Sushi"
                    role="tabpanel"
                    aria-labelledby="Sushi-tab"
                    className={`tab-pane fade${activeTab === "Sushi" ? " show active" : ""}`}
                  >
                    <div className={"food-menu-items-3"}>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-1.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Chicken Roll
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $25
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-2.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Happy Lunch Combo
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $29
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-3.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Spicy Beef Burrito
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $21
                          </span>
                        </div>
                      </div>
                      <div className={"food-menu-itemss"}>
                        <div className={"thumb"}>
                          <img src={"/assets/img/home-3/f-4.png"} alt={"img"} />
                        </div>
                        <div className={"content"}>
                          <h3 className={"title"}>
                            Classic Chicken Tacos
                          </h3>
                          <p>
                            Burger, coke, fries, chicken nuggets
                          </p>
                          <span className={"price"}>
                            $05
                          </span>
                        </div>
                      </div>
                      <div className={"food-button"}>
                        <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                          Reserve Table 
                          <i className={"fa-regular fa-arrow-up-right"} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"col-xl-3 col-lg-6 col-md-6 order-2 order-xl-3 wow fadeInUp"} data-wow-delay={".5s"}>
              <div className={"food-menu-image-2"}>
                <img src={"/assets/img/home-3/food-menu-2.jpg"} alt={"img"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
