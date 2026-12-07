import Link from "next/link";
import {
  catalogProducts,
  formatPrice,
} from "@/components/shop/products";

function getProduct(productId: string) {
  const product = catalogProducts.find((item) => item.id === productId);
  if (!product) throw new Error(`Missing featured menu product: ${productId}`);
  return product;
}

const signatureDish = getProduct("kacchi-biryani");
const chickenDish = getProduct("chicken-biryani");
const familyDish = getProduct("beef-tehari");

export default function Index4FoodMenu() {
  return (
    <section className="food-menu-section-4 section-padding fix">
      <div className="container">
        <div className="food-menu-wrapper-4">
          <div className="row g-4">
            <div className="col-lg-6">
              <div
                className="food-menu-box-items-4 bg-cover wow fadeInUp"
                data-wow-delay=".3s"
                style={{ backgroundImage: "url('/assets/img/home-4/food-bg-1.jpg')" }}
              >
                <div className="content">
                  <h2 className="title">
                    {signatureDish.name.split(" ")[0]}
                    <br />
                    {signatureDish.name.split(" ").slice(1).join(" ")}
                  </h2>
                  <p className="text">A SLOW-COOKED HOUSE SPECIAL</p>
                  <h3 className="price">{formatPrice(signatureDish.price)}</h3>
                  <Link href="/shop" className="theme-btn small-btn">
                    Order Now <i className="fa-solid fa-basket-shopping" />
                  </Link>
                </div>
                <div className="burger-image">
                  <img
                    src={signatureDish.image}
                    alt={signatureDish.name}
                    loading="lazy"
                  />
                </div>
                <div className="discount-boxx">
                  <img src="/assets/img/home-4/circle.png" alt="" />
                  <div className="cont">
                    <p>HOUSE</p>
                    <span>FAVORITE</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="food-menu-bg-box-4 bg-cover wow fadeInUp"
                data-wow-delay=".5s"
                style={{ backgroundImage: "url('/assets/img/home-4/food-bg-2.jpg')" }}
              >
                <div className="thumb">
                  <img src="/assets/img/home-4/menu.png" alt="" />
                </div>
                <div className="burger-imagee">
                  <img
                    src={chickenDish.image}
                    alt={chickenDish.name}
                    loading="lazy"
                  />
                </div>
              </div>
              <div
                className="food-menu-bgg-box-4 bg-cover wow fadeInUp"
                data-wow-delay=".7s"
                style={{ backgroundImage: "url('/assets/img/home-4/food-bg-3.jpg')" }}
              >
                <div className="cont">
                  <span>Family Favorite</span>
                  <h2>{familyDish.name}</h2>
                  <h3>MADE FRESH TO ORDER</h3>
                  <Link href="/shop" className="theme-btn small-btn">
                    View Menu <i className="fa-solid fa-basket-shopping" />
                  </Link>
                </div>
                <div className="chicken-imagee">
                  <img
                    src={familyDish.image}
                    alt={familyDish.name}
                    loading="lazy"
                  />
                </div>
                <div className="tomato">
                  <img src="/assets/img/home-4/tomato.png" alt="" />
                </div>
                <div className="shape">
                  <img src="/assets/img/home-4/shape-1.png" alt="" />
                </div>
              </div>
            </div>
          </div>
          <div className="food-menu-bottom">
            <div className="shape-image wow fadeInUp" data-wow-delay=".3s">
              <img src="/assets/img/home-4/shape-2.png" alt="" />
              <span>Family Catering</span>
            </div>
            <p className="wow fadeInUp" data-wow-delay=".7s">
              Planning a celebration or family gathering? Ask our team about
              catering options.
            </p>
            <Link
              href="/contact"
              className="theme-btn small-btn wow fadeInUp"
              data-wow-delay=".7s"
            >
              Contact Us <i className="fa-regular fa-arrow-up-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
