import Link from "next/link";

export default function ShopBanners() {
  return (
    <section className="shop-banner-section">
      <div className="row g-4">
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 rs-item-1 wow fadeInUp" data-wow-delay=".3s">
          <div
            className="shop-banner-items bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/shop-banner-1.jpg')" }}
          >
            <div className="content">
              <h2 className="title">
                Beef <br /> Burger
              </h2>
              <p className="text">PHENOMENON BURGER TASTE</p>
              <h3 className="price">$19-$39</h3>
              <Link href="/shop-details" className="theme-btn small-btn">
                Order Now <i className="fa-solid fa-basket-shopping" />
              </Link>
            </div>
            <h2 className="food-title">Burger</h2>
            <div className="burger-image">
              <img src="/assets/img/home-1/burger1.png" alt="img" />
            </div>
          </div>
        </div>
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 rs-item-2 wow fadeInUp" data-wow-delay=".5s">
          <div
            className="shop-banner-items-2 bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/shop-banner-2.jpg')" }}
          >
            <div className="content">
              <h2 className="title">QUESADILLA</h2>
              <p className="text">s.Wheat tortilla with spicy chicken bite</p>
              <div className="price-item">
                <h3 className="price">$19-$39</h3>
                <Link href="/shop-details" className="theme-btn small-btn">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
            </div>
            <div className="roll-image">
              <img src="/assets/img/home-1/roll.png" alt="img" />
            </div>
          </div>
        </div>
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6 rs-item-1 wow fadeInUp" data-wow-delay=".7s">
          <div
            className="shop-banner-items bg-cover"
            style={{ backgroundImage: "url('/assets/img/home-1/shop-banner-3.jpg')" }}
          >
            <div className="content">
              <h2 className="title">
                Italian <br /> food
              </h2>
              <p className="text">PHENOMENON BURGER TASTE</p>
              <h3 className="price">$19-$39</h3>
              <Link href="/shop-details" className="theme-btn small-btn">
                Order Now <i className="fa-solid fa-basket-shopping" />
              </Link>
            </div>
            <h2 className="food-title text-center">Italian</h2>
            <div className="ciken-image">
              <img src="/assets/img/home-1/ciken.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
