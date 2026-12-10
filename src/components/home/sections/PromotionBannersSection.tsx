export default function PromotionBannersSection() {
  return (
    <section className="shop-banner-section-9s section-padding">
      <div className="container container-9">
        <div className="row g-4">
          
          {/* Banner 1: Biryani */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="shop-banner-items-9s">
              <div className="thumb">
                <img src="/promotion/Kacchi-Biryani.jpeg" alt="Kacchi Biryani" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"10% OFFERS"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Authentic Taste"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"BIRYANI"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"Slow-cooked with premium spices"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Banner 2: Kebab / Grill */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="shop-banner-items-9s style-two">
              <div className="thumb">
                <img src="/promotion/kebab.webp" alt="Seekh Kebab" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"25% OFF : FOR ORDER"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Smoky & Juicy"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"KEBAB"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"Charcoal grilled to perfection"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Banner 3: Curry / Tehari */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
            <div className="shop-banner-items-9s">
              <div className="thumb">
                <img src="/promotion/beff-tehari.jpeg" alt="Beef Tehari" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"35% OFF NOW"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Spicy & Rich"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"TEHARI"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"A festive favorite, ready to serve"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}