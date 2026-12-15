const brands = ["b-1.png", "b-2.png", "b-3.png", "b-4.png", "b-5.png", "b-6.png"];

export default function BrandSlider() {
  return (
    <div className="brand-section-inner fix section-padding">
      <div className="container">
        <div className="brand-wrapper-3">
          <div className="swiper brand-slider-5">
            <div className="swiper-wrapper">
              {brands.map((brand) => (
                <div className="swiper-slide" key={brand}>
                  <div className="brand-image text-center">
                    <img src={`/assets/img/home-3/${brand}`} alt="img" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
