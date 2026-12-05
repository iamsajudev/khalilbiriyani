const features = [
  {
    icon: "02.svg",
    title: "Authentic recipes",
    description: "Traditional Bangladeshi flavors prepared with care.",
  },
  {
    icon: "03.svg",
    title: "Aromatic spices",
    description: "A rich, fragrant touch in every dish.",
  },
  {
    icon: "04.svg",
    title: "Quality ingredients",
    description: "Thoughtfully prepared favorites for your table.",
  },
  {
    icon: "05.svg",
    title: "Catering",
    description: "Ask about food for family and special events.",
  },
];

export default function Index3Features() {
  return (
    <section className="feature-section-3">
      <div className="container">
        <div className="row g-4">
          {features.map((feature, index) => (
            <div
              className="col-xl-3 col-lg-6 col-md-6"
              key={feature.title}
              data-wow-delay={`.${(index + 1) * 2}s`}
            >
              <div className="feature-box-items-3">
                <div className="icon">
                  <img src={`/assets/img/home-3/icon/${feature.icon}`} alt="" />
                </div>
                <div className="content">
                  <h2>{feature.title}</h2>
                  <p>{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
