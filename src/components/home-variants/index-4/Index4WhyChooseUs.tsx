import Link from "next/link";
import mockData from "@/data/mock-data.json";

const restaurantHighlights = [
  "Traditional Bangladeshi recipes",
  "Fragrant spices and quality ingredients",
  "Freshly prepared meals",
  "Family-style portions",
  "Catering for gatherings",
  "Warm neighborhood hospitality",
];

export default function Index4WhyChooseUs() {
  return (
    <section className="why-choose-us-section-4 section-padding pb-0">
      <div className="left-shape float-bob-y">
        <img src="/assets/img/home-4/choose-1.png" alt="" />
      </div>
      <div className="right-shape float-bob-y">
        <img src="/assets/img/home-4/choose-2.png" alt="" />
      </div>
      <div className="container">
        <div className="why-choose-us-wrapper-4">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="burger-image float-bob-y">
                <img
                  src="/assets/img/home-3/picture-mutton-biryani.png"
                  alt="A platter of traditional biryani"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="choose-us-content">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Our Promise
                  </span>
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    A Taste of Bangladesh, Made with Care
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/home-1/sec-line.png" alt="" />
                  </div>
                </div>
                <p className="text wow fadeInUp" data-wow-delay=".3s">
                  {mockData.company.description}
                </p>
                <div className="choose-us-box">
                  {[restaurantHighlights.slice(0, 3), restaurantHighlights.slice(3)].map(
                    (highlights, column) => (
                      <ul
                        className="list wow fadeInUp"
                        data-wow-delay={column === 0 ? ".3s" : ".5s"}
                        key={column}
                      >
                        {highlights.map((highlight) => (
                          <li key={highlight}>
                            <i className="fa-solid fa-chevrons-right" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
                <div className="choose-button wow fadeInUp" data-wow-delay=".7s">
                  <Link href="/shop" className="theme-btn theme-bg-2">
                    Order Online
                    <i className="fa-solid fa-basket-shopping" />
                  </Link>
                  <Link href="/reservation" className="theme-btn small-btn">
                    Reserve a Table
                    <i className="fa-regular fa-arrow-up-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
