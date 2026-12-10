import Link from "next/link";

const HERO_BG = "/Gemini_Generated_Image_qh1jjhqh1jjhqh1j.jpeg";

const POPULAR_ITEMS = [
  { label: "Kacchi Biriyani", href: "/shop?category=kacchi" },
  { label: "Mutton Biriyani", href: "/shop?category=mutton-biriyani" },
  { label: "Chicken Biriyani", href: "/shop?category=chicken-biriyani" },
  { label: "Beef Tehari", href: "/shop?category=tehari" },
  { label: "Shahi Morog Polao", href: "/shop?category=morog-polao" },
  { label: "Borhani & Firni", href: "/shop?category=drinks-desserts" },
];

export default function HeroSection() {
  return (
    <section
      className="hero-section-9 hero-9 fix hero-ptb image-distortion p-relative z-index-1"
      data-background={HERO_BG}
      style={{
        backgroundImage: `url("${HERO_BG}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container container-9">
        <div className="row">
          <div className="col-xl-7">
            <div className="hero-content">
              <span className="hero-sub wow fadeInUp">
                <span className="colors">{"Craving Authentic Kacchi?"}</span>
                {" Khalil Biriyani House"}
              </span>
              <h1 className="wow fadeInUp" data-wow-delay=".3s">
                {"Royal Biriyani & Kacchi, Delivered Piping Hot."}
              </h1>
              <p className="text wow fadeInUp" data-wow-delay=".5s">
                {
                  "Experience slow-cooked traditional mutton kacchi, aromatic tehari, and rich shahi delicacies from Khalil Biriyani House—freshly packed and delivered fast to your doorstep."
                }
              </p>
              <div
                className="hero-location-form wow fadeInUp"
                data-wow-delay=".7s"
              >
                <div className="location-item">
                  <button type="button" className="location-btn">
                    <i className="fa-solid fa-location-crosshairs" />{" "}
                    <span>{"Locate Me"}</span>
                  </button>
                </div>
                <div className="location-item location-input">
                  <i className="fa-solid fa-location-dot" />{" "}
                  <input
                    type="text"
                    placeholder="Enter your delivery area or address..."
                  />
                </div>
                <button type="submit" className="search-btn">
                  <i className="fa-solid fa-magnifying-glass" />{" "}
                  <span>{"Order Now"}</span>
                </button>
              </div>
              <div
                className="hero-popular-tags wow fadeInUp"
                data-wow-delay=".9s"
              >
                <span className="title">{"Popular Dishes :"}</span>{" "}
                {POPULAR_ITEMS.map((item) => (
                  <Link key={item.label} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <img src="/assets/img/home-9/hero-bottom.png" alt="" />
      </div>
    </section>
  );
}