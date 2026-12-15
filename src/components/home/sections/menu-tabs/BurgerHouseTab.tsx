import Link from "next/link";

export default function BurgerHouseTab() {
  return (
    <div id="2" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Kacchi Biryani */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Kacchi Biryani" />
              <div className="cont">
                <h3>Kacchi Biryani</h3>
                <p>Authentic slow-cooked mutton biryani with premium chinigura rice.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Mutton Kacchi (Single) <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mutton Kacchi (Double) <span className="menu-line" /> <span>$18.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Kacchi (Single) <span className="menu-line" /> <span>$11.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Kacchi (Double) <span className="menu-line" /> <span>$17.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Kacchi <span className="menu-line" /> <span>$10.99</span></li>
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

        {/* 2. Morog Polao */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Morog Polao" />
              <div className="cont">
                <h3>Morog Polao</h3>
                <p>Aromatic chicken polao cooked with ghee and traditional spices.</p>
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

        {/* 3. Beef Tehari */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Beef Tehari" />
              <div className="cont">
                <h3>Beef Tehari</h3>
                <p>Spicy and flavorful beef tehari, a festive favorite.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Tehari (Regular) <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Tehari (Large) <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Special Tehari <span className="menu-line" /> <span>$15.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Tehari with Borhani <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Family Tehari Platter <span className="menu-line" /> <span>$26.99</span></li>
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

        {/* 4. Sides & Sides */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Sides" />
              <div className="cont">
                <h3>Traditional Sides</h3>
                <p>Complete your biryani experience with our classic sides.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Borhani (Glass) <span className="menu-line" /> <span>$2.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Raita <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Salad <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Extra Meat Curry <span className="menu-line" /> <span>$5.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Extra Aloo <span className="menu-line" /> <span>$1.50</span></li>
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

        {/* 5. Desserts */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/11.svg" alt="Desserts" />
              <div className="cont">
                <h3>Sweet Endings</h3>
                <p>Traditional sweet treats to finish your meal perfectly.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Shahi Firni <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Rosogolla (2 pcs) <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Gulab Jamun (2 pcs) <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Misti Doi <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Payesh <span className="menu-line" /> <span>$4.99</span></li>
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

        {/* 6. Drinks */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/12.svg" alt="Drinks" />
              <div className="cont">
                <h3>Beverages</h3>
                <p>Refreshing drinks to complement your rich and spicy meal.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Mango Lassi <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Sweet Lassi <span className="menu-line" /> <span>$3.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Masala Cha <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Soft Drinks <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mineral Water <span className="menu-line" /> <span>$1.00</span></li>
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