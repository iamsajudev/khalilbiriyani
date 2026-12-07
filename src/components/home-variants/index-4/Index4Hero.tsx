import Link from "next/link";
import mockData from "@/data/mock-data.json";

const heroSlides = [
  {
    productId: "kacchi-biryani",
    image: "/assets/img/home-3/picture-mutton-biryani.png",
    eyebrow: "A slow-cooked classic",
  },
  {
    productId: "chicken-biryani",
    image: "/assets/img/home-3/authentic-indian-biryani-served-traditional-clay.png",
    eyebrow: "A neighborhood favorite",
  },
].map((slide) => {
  const product = mockData.products.find(
    (candidate) => candidate.id === slide.productId,
  );

  if (!product) {
    throw new Error(`Missing homepage hero product: ${slide.productId}`);
  }

  return { ...slide, product };
});

function getStartingPrice() {
  const product = mockData.products.find(
    (candidate) => candidate.id === "chicken-biryani",
  );
  if (!product) throw new Error("Missing homepage starting-price product");
  return product.price;
}

const startingPrice = getStartingPrice();

export default function Index4Hero() {
  return (
    <section
      className="hero-section hero-4 hero-ptb image-distortion p-relative z-index-1"
      data-background="/assets/img/home-4/hero-bg.jpg"
      style={{ backgroundImage: "url('/assets/img/home-4/hero-bg.jpg')" }}
    >
      <div className="bg-shape">
        <img src="/assets/img/home-4/hero-shape.png" alt="" />
      </div>
      <div className="arrow float-bob-y">
        <img src="/assets/img/home-4/arrow.png" alt="" />
      </div>
      <div className="discount-box">
        <img src="/assets/img/home-4/circle.png" alt="" />
        <div className="cont">
          <p>FROM</p>
          <span>${startingPrice.toFixed(2)}</span>
        </div>
      </div>
      <span className="text">Biryani</span>
      <div className="swiper hero-slider">
        <div className="swiper-wrapper">
          {heroSlides.map(({ product, image, eyebrow }) => {
            const [firstWord, ...remainingWords] = product.name.split(" ");

            return (
              <div className="swiper-slide" key={product.id}>
                <div className="hero-slider-items">
                  <div className="container">
                    <div className="row g-4 align-items-center">
                      <div className="col-lg-6 order-2 order-lg-1">
                        <div className="hero-image">
                          <img src={image} alt={product.name} />
                        </div>
                      </div>
                      <div className="col-lg-6 order-1 order-lg-2">
                        <div className="hero-content">
                          <span className="hero-sub">{eyebrow}</span>
                          <h1 className="hero-title hero_title" aria-label={product.name}>
                            <span className="hero-title-line split-line" aria-hidden="true">
                              {firstWord}
                            </span>
                            <span className="hero-title-line split-line" aria-hidden="true">
                              {remainingWords.join(" ")}
                            </span>
                          </h1>
                          <p>{product.description}</p>
                          <div className="hero-btn">
                            <Link href="/shop" className="theme-btn">
                              Order Now <i className="fa-solid fa-basket-shopping" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="arrow-button">
        <button className="array-prev" aria-label="Previous featured dish">
          <img src="/assets/img/home-4/icon/03.svg" alt="" />
        </button>
        <button className="array-next" aria-label="Next featured dish">
          <img src="/assets/img/home-4/icon/04.svg" alt="" />
        </button>
      </div>
    </section>
  );
}
