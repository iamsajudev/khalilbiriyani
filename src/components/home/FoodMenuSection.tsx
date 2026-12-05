"use client";

import { useState } from "react";

const tabs = [
  { id: "Burger", label: "Beef Burger", delay: ".2s" },
  { id: "Pizza", label: "Chicken Pizza", delay: ".4s" },
  { id: "Fresh", label: "Fresh Pasta", delay: ".6s" },
  { id: "Sushi", label: "Hot Sushi", delay: ".6s" },
  { id: "Juice", label: "Drink & Juice", delay: ".6s" },
];

const menuItems = [
  "Cheesy Beef Nachos",
  "Grilled Chicken Sub",
  "Cheesy Garlic Cream",
  "Spicy Beef Burrito",
  "Happy Lunch Combo",
  "Spicy Chicken Nuggets",
  "Deluxe Club Sandwich",
  "Crunchy Fish Burger",
  "Classic Chicken Tacos",
  "Crispy Onion Rings",
];

function MenuItems({ start, end, animated }: { start: number; end: number; animated: boolean }) {
  return (
    <div
      className={`col-lg-6${animated ? " wow fadeInUp" : ""}`}
      data-wow-delay={animated ? (start === 0 ? ".3s" : ".5s") : undefined}
    >
      <div className={`food-menu-wrapper${start === 5 ? " style-2" : ""}`}>
        {menuItems.slice(start, end).map((title, offset) => {
          const index = start + offset + 1;
          return (
            <div className="food-menu-items" key={title}>
              <div className="thumb">
                <img src={`/assets/img/home-1/food-menu-${index}.png`} alt="img" />
              </div>
              <div className="content">
                <h3 className="title">{title}</h3>
                <p>Burger, coke, fries, chicken nuggets</p>
                <span className="price">$29</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FoodMenuSection() {
  const [activeTab, setActiveTab] = useState("Burger");

  return (
    <section className="food-menu-section section-padding pt-0">
      <div className="food-menu-line">
        <img src="/assets/img/home-1/food-menu-line.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Best Food Menu
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our Best Foods Menus
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <ul className="nav">
          {tabs.map(({ id, label, delay }) => (
            <li className="nav-item wow fadeInUp" data-wow-delay={delay} key={id}>
              <a
                href={`#${id}`}
                className={`nav-link${activeTab === id ? " active" : ""}`}
                role="tab"
                aria-selected={activeTab === id}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveTab(id);
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="tab-content">
          {tabs.map(({ id }) => (
            <div
              id={id}
              className={`tab-pane fade${activeTab === id ? " show active" : ""}`}
              role="tabpanel"
              key={id}
            >
              <div className="row g-4">
                <MenuItems start={0} end={5} animated={id === "Burger"} />
                <MenuItems start={5} end={10} animated={id === "Burger"} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
