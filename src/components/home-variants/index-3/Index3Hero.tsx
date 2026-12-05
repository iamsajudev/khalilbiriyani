import mockData from "@/data/mock-data.json";
import { catalogProducts } from "@/components/shop/products";

const heroDish = catalogProducts[0];

export default function Index3Hero() {
  return (
    <section className={"hero-section-2 hero-3 image-moving fix bg-cover"} style={{ "backgroundImage": "url(/assets/img/home-3/hero-bg.webp)" }}>

      <div className={"left-shape float-bob-y"}>
        <img src={"/assets/img/home-3/biriyani-gif-1.png"} alt={"img"} />
      </div>
      <div className={"bottom-shape"}>
        <img src={"/assets/img/home-3/overlay.png"} alt={"img"} />
      </div>
      <div className={"chili-shape float-bob-y"}>
        <img src={"/assets/img/home-3/chili.png"} alt={"img"} />
      </div>
      <div className={"arrow-shape float-bob-y"}>
        <img src={"/assets/img/home-3/arrow.png"} alt={"img"} />
      </div>
      <div className={"tomato-shape float-bob-x"}>
        <img src={"/assets/img/home-3/tomato.png"} alt={"img"} />
      </div>
      <div className={"shape"}>
        <img src={"/assets/img/home-3/tara.png"} alt={"img"} />
      </div>
      <div className={"leaf"}>
        <img src={"/assets/img/home-3/leaf.png"} alt={"img"} />
      </div>
      <div className={"leaf-2"}>
        <img src={"/assets/img/home-3/leaf-2.png"} alt={"img"} />
      </div>
      <div className={"leaf-3"}>
        <img src={"/assets/img/home-3/leaf-3.png"} alt={"img"} />
      </div>
      <div className={"ratting-box float-bob-x d-none d-xxl-block"}>
        <img src={"/assets/img/home-3/ratting.png"} alt={"img"} />
      </div>
      <div className={"container"}>
        <div className={"row g-4 align-items-center"}>
          <div className={"col-lg-6"}>
            <div className={"hero-content"}>
              <span className={"split-title text-sm"}>
                {mockData.company.tagline}
              </span>
              <h1 className={"wow fadeInUp"} data-wow-delay={".3s"}>
                {heroDish.name}
              </h1>
              <p className={"wow fadeInUp text-white spacing"} data-wow-delay={".5s"}>
                {mockData.company.description.slice(0, 50)}...
              </p>
              <div className={"icon-item wow fadeInUp"} data-wow-delay={".7s"}>
                {/* <img src={"/assets/img/home-3/icon/01.svg"} alt={"img"} /> */}
                <div className={"content"}>
                  <span>
                    Call for Catering
                  </span>
                  <h2>
                    <a href={`tel:${mockData.company.phone}`}>
                      {mockData.company.phoneDisplay}
                    </a>
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-lg-6"}>
            <div className={"hero-image"}>
              <img src={heroDish.image} alt={heroDish.name} className={"tilt_scale"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
