import Link from "next/link";

export default function PizzaHubTab() {
  return (
    <div id="3" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Classic Morog Polao */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Morog Polao" />
              <div className="cont">
                <h3>Classic Morog Polao</h3>
                <p>Aromatic chicken polao cooked with ghee, milk, and traditional spices.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Chicken Morog Polao <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Roast Morog Polao <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Special Morog Polao <span className="menu-line" /> <span>$15.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Half Morog Polao <span className="menu-line" /> <span>$7.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Family Morog Polao <span className="menu-line" /> <span>$29.99</span></li>
            </ul>
            <Link href="/shop" className="link-btn">
              <span className="text">
                <span className="text-default">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>{" "}
                <span className="text-hover">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* 2. Premium Chicken Dishes */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Premium Chicken" />
              <div className="cont">
                <h3>Premium Chicken Dishes</h3>
                <p>Rich and flavorful chicken dishes cooked with premium ingredients.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Chicken Roast <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Korma <span className="menu-line" /> <span>$10.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Rezala <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Bhuna <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Butter Chicken <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <Link href="/shop" className="link-btn">
              <span className="text">
                <span className="text-default">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>{" "}
                <span className="text-hover">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* 3. Chicken Combos */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Chicken Combo" />
              <div className="cont">
                <h3>Chicken Combos</h3>
                <p>Perfect meal combinations to satisfy your cravings.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Morog Polao + Borhani <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Morog Polao + Roast <span className="menu-line" /> <span>$18.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Morog Polao + Firni <span className="menu-line" /> <span>$15.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Curry + Rice <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Family Chicken Feast <span className="menu-line" /> <span>$45.99</span></li>
            </ul>
            <Link href="/shop" className="link-btn">
              <span className="text">
                <span className="text-default">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>{" "}
                <span className="text-hover">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* 4. Sides & Extras */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Sides" />
              <div className="cont">
                <h3>Sides & Extras</h3>
                <p>Add-ons to make your morog polao experience even better.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Extra Chicken Piece <span className="menu-line" /> <span>$4.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Extra Borhani <span className="menu-line" /> <span>$2.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Raita <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Green Salad <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Pickle (Achar) <span className="menu-line" /> <span>$1.50</span></li>
            </ul>
            <Link href="/shop" className="link-btn">
              <span className="text">
                <span className="text-default">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>{" "}
                <span className="text-hover">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* 5. Drinks & Desserts */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/11.svg" alt="Drinks" />
              <div className="cont">
                <h3>Drinks & Desserts</h3>
                <p>Complete your meal with our refreshing drinks and sweet treats.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Borhani <span className="menu-line" /> <span>$2.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mango Lassi <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Shahi Firni <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Rosogolla (2 pcs) <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Masala Cha <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <Link href="/shop" className="link-btn">
              <span className="text">
                <span className="text-default">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>{" "}
                <span className="text-hover">
                  Order Now <i className="fa-regular fa-arrow-right" />
                </span>
              </span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}