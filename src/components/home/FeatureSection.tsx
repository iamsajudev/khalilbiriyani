import Link from "next/link";

const features = [
  { title: "TESTY & SPICY", icon: "icon-1.svg", number: "01" },
  { title: "QUALITY FOODS", icon: "icon-2.svg", number: "02", active: true },
  { title: "ORIGINAL RECIPES", icon: "icon-3.svg", number: "03" },
  { title: "FAST DELIVERY", icon: "icon-4.svg", number: "04" },
];

export default function FeatureSection() {
  return (
    <section className="feature-section fix">
      <div className="row">
        {features.map(({ title, icon, number, active }, index) => (
          <div
            className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
            data-wow-delay={`.${(index + 1) * 2}s`}
            key={number}
          >
            <div className={`feature-box-items${active ? " active" : ""}`}>
              <div className="icon">
                <img src={`/assets/img/home-1/${icon}`} alt="img" />
              </div>
              <div className="content">
                <h2 className="title">{title}</h2>
                <p>
                  Temperate ocean-bass sea chub unicorn treefish eulachon tidewater
                  goby.
                </p>
                <Link href="/shop-details" className="theme-btn theme-bg-2 ">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
              <span className="number">{number}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
