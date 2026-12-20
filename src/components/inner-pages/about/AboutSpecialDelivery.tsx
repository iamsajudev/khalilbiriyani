import { SiteInformationResponse } from "@/lib/site-information";


type SiteSettings = SiteInformationResponse["settings"];

const promises = [
  {
    number: "01",
    title: "Traditional recipes",
    description: "Time-honored Bangladeshi dishes and familiar flavors.",
  },
  {
    number: "02",
    title: "Aromatic spices",
    description: "Fragrant spices bring depth to signature biryani.",
  },
  {
    number: "03",
    title: "Quality ingredients",
    description: "Carefully prepared favorites made with quality ingredients.",
  },
  {
    number: "04",
    title: "Warm hospitality",
    description: "Food and service prepared with care for every guest.",
  },
] as const;

function PromiseColumn({
  first,
  second,
  alignNumbers = false,
}: {
  first: (typeof promises)[number];
  second: (typeof promises)[number];
  alignNumbers?: boolean;
}) {
  const numberClassName = alignNumbers ? "number style-left" : "number";

  return (
    <div className="left-item">
      <div className={numberClassName}>
        <span>{first.number}</span>
      </div>
      <div className="special-delivery-box">
        <h3>{first.title}</h3>
        <p>{first.description}</p>
      </div>
      <div className="special-delivery-box style-top">
        <h3>{second.title}</h3>
        <p>{second.description}</p>
      </div>
      <div className={numberClassName}>
        <span className="style-2">{second.number}</span>
      </div>
    </div>
  );
}

export default function AboutSpecialDelivery({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const tagline = settings?.site_motto || "Authentic Bangladeshi Cuisine";

  return (
    <section className="special-delivery-section-3 section-padding fix">
      <div className="bg-shape">
        <img src="/assets/img/home-3/delevary-bg.png" alt="" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/home-3/shape-3.png" alt="" />
      </div>
      <div className="bread-shape float-bob-y">
        <img src="/assets/img/home-3/bread.png" alt="" />
      </div>
      <div className="tomato-shape float-bob-y">
        <img src="/assets/img/home-3/tomato-2.png" alt="" />
      </div>
      <div className="meat-shape float-bob-y">
        <img src="/assets/img/home-3/meat.png" alt="" />
      </div>
      <div className="leaf-shape float-bob-x">
        <img src="/assets/img/home-3/leaf-4.png" alt="" />
      </div>
      <div className="leaf-shape-2 float-bob-y">
        <img src="/assets/img/home-3/leaf-5.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our cooking
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            {tagline}
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
        </div>
        <div className="special-delivery-wrapper-3">
          <div className="vector-1">
            <img src="/assets/img/home-3/vector-1.png" alt="" />
          </div>
          <div className="vector-2">
            <img src="/assets/img/home-3/vector-2.png" alt="" />
          </div>
          <div className="vector-3">
            <img src="/assets/img/home-3/vector-3.png" alt="" />
          </div>
          <div className="vector-4">
            <img src="/assets/img/home-3/vector-4.png" alt="" />
          </div>
          <PromiseColumn first={promises[0]} second={promises[2]} />
          <div className="burger-image">
            <img src="/assets/img/home-3/rice.png" alt="Biryani rice" />
          </div>
          <PromiseColumn
            first={promises[1]}
            second={promises[3]}
            alignNumbers
          />
        </div>
      </div>
    </section>
  );
}