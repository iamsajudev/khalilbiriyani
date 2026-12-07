import Link from "next/link";
import {
  catalogProducts,
  categories,
} from "@/components/shop/products";

const featuredCategoryIds = ["biryanis", "curry", "tandoori-special"];
const cardBackgrounds = [
  "/assets/img/home-4/red-bg.png",
  "/assets/img/home-4/green-bg.png",
  "/assets/img/home-4/lemon-bg.png",
];

export default function Index4ShopDrinks() {
  const featuredCategories = categories.filter((category) =>
    featuredCategoryIds.includes(category.id),
  );

  return (
    <section className="shop-drink-section">
      <div className="container">
        <div className="row g-4">
          {featuredCategories.map((category, index) => {
            const product = catalogProducts.find(
              (item) => item.categoryId === category.id,
            );

            if (!product) return null;

            return (
              <div
                className="col-xl-4 col-lg-6 col-md-6"
                key={category.id}
              >
                <div className="shop-drink-box-item">
                  <div className="bg-shape">
                    <img src={cardBackgrounds[index]} alt="" />
                  </div>
                  <div className="shape">
                    <img src="/assets/img/home-4/chaka.png" alt="" />
                  </div>
                  <div className="shop-drink-content">
                    <h2>
                      <Link href="/shop">{category.name}</Link>
                    </h2>
                    <Link href="/shop" className="theme-btn">
                      See Menu
                      <img src="/assets/img/home-4/icon/02.svg" alt="" />
                    </Link>
                  </div>
                  <div className="drink-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
