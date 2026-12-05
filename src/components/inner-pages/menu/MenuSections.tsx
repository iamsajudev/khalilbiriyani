import Link from "next/link";

const description =
  "Gorgonzola, mozzarella, taleggio Red onions, capers, olives Porem ipsum dolor sit amet, consectetur";

const sellingFood = [
  { title: "Soda Lemon Juice", image: "food-1.png", price: "$09" },
  { title: "Hot Chicken Pizza", image: "food-2.png", price: "$17" },
  { title: "Spicy Chicken Grill", image: "food-3.png", price: "$09" },
  { title: "Crispy Onion Rings", image: "food-31.png", price: "$17" },
  { title: "Spicy Beef Burrito", image: "food-32.png", price: "$09" },
  { title: "Chicken Black Grill", image: "food-4.png", price: "$21" },
  { title: "Spicy Chicken Sandwitch", image: "food-5.png", price: "$25" },
  { title: "Soda Orange Juice", image: "food-6.png", price: "$15" },
  { title: "Classic Chicken Tacos", image: "food-66.png", price: "$25" },
  { title: "Happy Lunch Combo", image: "food-67.png", price: "$15" },
];

const sideMenus = [
  { title: "Hot Chicken Nuggets", image: "best-menu-1.png" },
  { title: "Grilled Chicken Sub", image: "best-menu-2.png" },
  { title: "Deluxe Club Sandwich", image: "best-menu-3.png" },
  { title: "Cheesy Garlic Bread", image: "best-menu-4.png" },
  { title: "Happy Lunch Combo", image: "best-menu-5.png" },
  { title: "Crunchy Fish Burger", image: "best-menu-6.png" },
];

function FoodStars() {
  return (
    <div className="star">
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-light fa-star" />
    </div>
  );
}

function BestSellingItem({
  title,
  image,
  price,
}: (typeof sellingFood)[number]) {
  return (
    <div className="best-food-selling-item-4">
      <div className="thumb">
        <img src={`/assets/img/home-4/${image}`} alt="img" />
      </div>
      <div className="content">
        <h3 className="title">{title}</h3>
        <p>{description}</p>
        <span className="price">{price}</span>
      </div>
    </div>
  );
}

export function BestSellingFoodSection() {
  return (
    <section className="best-selling-food-section section-padding fix">
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Best Food Menu
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our Best Selling Food
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="row g-4">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
            {sellingFood.slice(0, 5).map((food) => (
              <BestSellingItem key={food.image} {...food} />
            ))}
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
            {sellingFood.slice(5).map((food) => (
              <BestSellingItem key={food.image} {...food} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpecialMenuBanner() {
  return (
    <section className="special-menu-banner-two fix section-padding image-moving pt-0">
      <div className="shape d-none d-xxl-block float-bob-y">
        <img src="/assets/img/home-2/shape9.png" alt="img" />
      </div>
      <div className="shape-2 d-none d-xxl-block float-bob-y">
        <img src="/assets/img/home-2/shape10.png" alt="img" />
      </div>
      <div className="container">
        <div
          className="special-menu-banner-wrapper-two bg-cover"
          style={{ backgroundImage: "url('/assets/img/home-2/offer-bg.jpg')" }}
        >
          <div className="content">
            <span className="sub-text">Special Menu</span>
            <h2 className="split-title">Special Offer</h2>
            <p>The mouth-watering aroma of sizzling burgers now fills</p>
          </div>
          <div className="pizza-image">
            <img
              src="/assets/img/home-2/pizza-image.png"
              alt="img"
              className="tilt_scale"
            />
          </div>
          <Link href="/shop-details" className="theme-btn small-btn">
            Order Now <i className="fa-solid fa-basket-shopping" />
          </Link>
          <div className="vec-shape float-bob-x">
            <img src="/assets/img/home-2/vec.png" alt="img" />
          </div>
          <div className="shape-3">
            <img src="/assets/img/home-2/shape3.png" alt="img" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BestMenuItem({
  title,
  image,
}: (typeof sideMenus)[number]) {
  return (
    <li>
      <div className="thumb">
        <img src={`/assets/img/home-2/${image}`} alt="img" />
      </div>
      <div className="content">
        <FoodStars />
        <h3 className="title">{title}</h3>
        <div className="price-list">
          <span>£14.90</span>
          <Link href="/shop-cart" className="cart-icon" aria-label="Add to cart">
            <i className="fa-solid fa-basket-shopping" />
          </Link>
        </div>
      </div>
    </li>
  );
}

export function BestFoodMenuSection() {
  return (
    <section className="best-food-menu-two fix section-padding pt-0">
      <div className="shape">
        <img src="/assets/img/home-2/shape8.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Best Food Menu
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our Best Foods Menus
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="row g-3">
          <div className="col-xl-3 cols-item-1 col-lg-6 wow fadeInUp" data-wow-delay=".3s">
            <ul className="best-food-menu-list-two">
              {sideMenus.slice(0, 3).map((food) => (
                <BestMenuItem key={food.image} {...food} />
              ))}
            </ul>
          </div>
          <div className="col-xl-6 cols-item-3 wow fadeInUp" data-wow-delay=".5s">
            <div
              className="best-food-menu-wrap-two bg-cover"
              style={{ backgroundImage: "url('/assets/img/home-2/food-menu-bg.jpg')" }}
            >
              <div className="content">
                <h2 className="title">
                  Special <br /> Biryani
                </h2>
                <p className="text">PHENOMENON BURGER TASTE</p>
                <div className="price-items">
                  <span>$19.99</span>
                  <p>$39.99</p>
                </div>
                <Link href="/shop-details" className="theme-btn small-btn">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
              <div className="rice-image">
                <img src="/assets/img/home-2/rice.png" alt="img" />
                <div className="discount">
                  <img src="/assets/img/home-2/discount.png" alt="img" />
                </div>
              </div>
              <div className="bg-shape">
                <img src="/assets/img/home-2/bg-shape-1.png" alt="img" />
              </div>
            </div>
          </div>
          <div className="col-xl-3 cols-item-2 col-lg-6 wow fadeInUp" data-wow-delay=".7s">
            <ul className="best-food-menu-list-two">
              {sideMenus.slice(3).map((food) => (
                <BestMenuItem key={food.image} {...food} />
              ))}
            </ul>
          </div>
        </div>
        <div className="bottom-text wow fadeInUp" data-wow-delay=".9s">
          <p>
            KhalilBiriyani serves aromatic biryani and freshly prepared favorites made with quality ingredients and traditional recipes.
            burgers and shakes are made pretty hot and tasty. The ultimate “melt
            in your mouth” experience.
          </p>
          <Link href="/shop-details" className="theme-btn small-btn">
            Order Now <i className="fa-solid fa-basket-shopping" />
          </Link>
        </div>
      </div>
    </section>
  );
}
