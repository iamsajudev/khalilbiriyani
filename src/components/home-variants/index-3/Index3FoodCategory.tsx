import Link from "next/link";

export default function Index3FoodCategory() {
  return (
    <section className={"food-category-section section-padding fix"}>
      <div className={"left-shape float-bob-y"}>
        <img src={"/assets/img/home-3/food-shape-2.png"} alt={"img"} />
      </div>
      <div className={"left-shape-2 float-bob-y"}>
        <img src={"/assets/img/home-3/food-shape-3.png"} alt={"img"} />
      </div>
      <div className={"right-shape float-bob-y"}>
        <img src={"/assets/img/home-3/food-shape-4.png"} alt={"img"} />
      </div>
      <div className={"right-shape-2 float-bob-y"}>
        <img src={"/assets/img/home-3/food-shape-5.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"section-title text-center"}>
          <span className={"sub-title tz-sub-tilte tz-sub-anim tx-subTitle"}>
            Food Category
          </span>
          <h2 className={"tx-title sec_title  tz-itm-title tz-itm-anim"}>
             Our Delicious Fast Foods 
          </h2>
          <div className={"sec-line mt-3 mb-4"}>
            <img src={"/assets/img/home-1/sec-line.png"} alt={"img"} />
          </div>
          <p>
             Get your orders delivered quickly with reliable shipping partners and real-time 
            <br />
             order tracking. Easy and transparent returns with clear policies. 
          </p>
        </div>
        <div className={"row g-4"}>
          <div className={"col-xl-3 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".3s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-1.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Loaded French Fries
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $12.99
                </h4>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".5s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-2.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Double Patty Burger
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $15.99
                </h4>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".7s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-3.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Spicy Chicken Roll
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $14.99
                </h4>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".9s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-4.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Double Cheese Pizza
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $04.99
                </h4>
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-6 col-md-6 cols-item-1 wow fadeInUp"} data-wow-delay={".3s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-5.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Crispy Classic Onion
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $10.99
                </h4>
              </div>
            </div>
          </div>
          <div className={"col-xl-6 col-lg-12 cols-item-3 wow fadeInUp"} data-wow-delay={".5s"}>
            <div className={"food-banner-items bg-cover"} style={{"backgroundImage": "url('/assets/img/home-3/food-bg.jpg')"}}>
              <div className={"content"}>
                <h4 className={"title"}>
                   Special 
                  <br />
                   Biryani 
                </h4>
                <h5 className={"price"}>
                  $19.99 
                  <span>
                    $39.99
                  </span>
                </h5>
                <div className={"coming-soon-time"}>
                  <div className={"timer-content"}>
                    <h2 id={"day"}>
                      00
                    </h2>
                    <span>
                      Days
                    </span>
                  </div>
                  <div className={"timer-dot"}>
                    <span />
                    <span />
                  </div>
                  <div className={"timer-content style-2"}>
                    <h2 id={"hour"}>
                      00
                    </h2>
                    <span>
                      Hours
                    </span>
                  </div>
                  <div className={"timer-dot"}>
                    <span />
                    <span />
                  </div>
                  <div className={"timer-content style-2"}>
                    <h2 id={"min"}>
                      00
                    </h2>
                    <span>
                      Minutes
                    </span>
                  </div>
                  <div className={"timer-dot"}>
                    <span />
                    <span />
                  </div>
                  <div className={"timer-content style-2"}>
                    <h2 id={"sec"}>
                      00
                    </h2>
                    <span>
                      Seconds
                    </span>
                  </div>
                </div>
                <Link href={"/shop-details"} className={"theme-btn small-btn"}>
                  Order Now 
                  <i className={"fa-solid fa-basket-shopping"} />
                </Link>
              </div>
              <div className={"shape-image"}>
                <img src={"/assets/img/home-3/food-shape.png"} alt={"img"} />
              </div>
              <div className={"chiken-image"}>
                <img src={"/assets/img/home-3/food-7.png"} alt={"img"} />
              </div>
              <div className={"offer-image"}>
                <img src={"/assets/img/home-3/offer.png"} alt={"img"} />
              </div>
            </div>
          </div>
          <div className={"col-xl-3 col-lg-6 col-md-6 cols-item-2 wow fadeInUp"} data-wow-delay={".7s"}>
            <div className={"food-category-card-item"}>
              <Link href={"/shop"} className={"arrow"}>
                <i className={"fa-solid fa-plus"} />
              </Link>
              <div className={"food"}>
                <img src={"/assets/img/home-3/food-6.png"} alt={"img"} />
              </div>
              <div className={"food-content"}>
                <div className={"content-item"}>
                  <div className={"item"}>
                    <div className={"star"}>
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-etch fa-solid fa-star"} />
                      <i className={"fa-light fa-star"} />
                    </div>
                    <h3>
                      <Link href={"/shop-details"}>
                        Spicy Beef Burrito
                      </Link>
                    </h3>
                    <p>
                      Spicy with garlic &amp; tomato sass
                    </p>
                  </div>
                  <Link href={"/wishlist"} className={"heart"}>
                    <i className={"fa-regular fa-heart"} />
                  </Link>
                </div>
                <h4>
                  $09.99
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
