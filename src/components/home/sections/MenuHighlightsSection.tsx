import Link from "next/link";
import AllRestaurantsTab from "@/components/home/sections/menu-tabs/AllRestaurantsTab";
import BurgerHouseTab from "@/components/home/sections/menu-tabs/BurgerHouseTab";
import PizzaHubTab from "@/components/home/sections/menu-tabs/PizzaHubTab";
import SushiBarTab from "@/components/home/sections/menu-tabs/SushiBarTab";
import BBQGrillTab from "@/components/home/sections/menu-tabs/BBQGrillTab";
import SpiceGardenTab from "@/components/home/sections/menu-tabs/SpiceGardenTab";
import FreshBowlTab from "@/components/home/sections/menu-tabs/FreshBowlTab";

export default function MenuHighlightsSection() {
  return (
    <section className="menu-highlight-section section-padding fix bg-white">
      <div className="shape-1 d-none d-xxl-block">
        <img src="/assets/img/home-9/menu-shape-01.png" alt="" />
      </div>
      <div className="shape-2 d-none d-xxl-block">
        <img src="/assets/img/home-9/menu-shape-02.png" alt="" />
      </div>
      <div className="shape-3 d-none d-xxl-block">
        <img src="/assets/img/home-9/menu-shape-03.png" alt="" />
      </div>
      <div className="shape-4 d-none d-xxl-block">
        <img src="/assets/img/home-9/menu-shape-04.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center style-9">
          <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
            <span>{"Explore Our"}</span>
            {"Delicious Menu"}
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            {"Menu Highlights "}
            <span>{"& Specials"}</span>
          </h2>
          <p>
            {"Explore our carefully crafted menu featuring fresh ingredients, signature recipes, and customer-favorite "}
            <br />
            {" dishes. From traditional biryanis to chef-inspired specialties."}
          </p>
          <ul className="nav">
            {[
              "All Items",           // All Restaurants এর বদলে
              "Kacchi Biryani",      // Burger House এর বদলে
              "Morog Polao",         // Pizza Hub এর বদলে
              "Beef Tehari",         // Sushi Bar এর বদলে
              "Kebab & Grill",       // BBQ Grill এর বদলে
              "Curry & Rezala",      // Spice Garden এর বদলে
              "Desserts & Drinks",   // Fresh Bowl এর বদলে
            ].map((label, index) => (
              <li
                className="nav-item wow fadeInUp"
                data-wow-delay={`.${index < 2 ? (index + 1) * 2 : 6}s`}
                key={label}
              >
                <a
                  href={`#${index + 1}`}
                  data-bs-toggle="tab"
                  className={`nav-link${index === 0 ? " active" : ""}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="tab-content">
          <AllRestaurantsTab />
          <BurgerHouseTab />
          <PizzaHubTab />
          <SushiBarTab />
          <BBQGrillTab />
          <SpiceGardenTab />
          <FreshBowlTab />
        </div>
        <div className="text-center">
          <Link href="/menu" className="theme-btn">
            {"See All Menu Prices"}
            <i className="fa-light fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}