import Link from "next/link";

export default function FreshBowlTab() {
  return (
    <div id="7" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Traditional Sweets */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Sweets" />
              <div className="cont">
                <h3>Traditional Sweets</h3>
                <p>Delight in our authentic Bangladeshi sweet treats.</p>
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
              <li>Payesh (Rice Pudding) <span className="menu-line" /> <span>$4.99</span></li>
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

        {/* 2. Refreshing Drinks */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Drinks" />
              <div className="cont">
                <h3>Refreshing Drinks</h3>
                <p>Cool down with our traditional and modern beverages.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Borhani (Traditional Yogurt Drink) <span className="menu-line" /> <span>$2.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Sweet Lassi <span className="menu-line" /> <span>$3.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mango Lassi <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Fresh Lime Soda <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Masala Cha (Tea) <span className="menu-line" /> <span>$2.50</span></li>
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

        {/* 3. Cold Beverages */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Beverages" />
              <div className="cont">
                <h3>Cold Beverages</h3>
                <p>Ice-cold drinks to complement your spicy meal.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Coca-Cola <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Sprite <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Fanta <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Iced Lemon Tea <span className="menu-line" /> <span>$2.99</span></li>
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

        {/* 4. Hot Drinks */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Hot Drinks" />
              <div className="cont">
                <h3>Hot Drinks</h3>
                <p>Warm up with our selection of traditional hot beverages.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Masala Tea <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Black Tea <span className="menu-line" /> <span>$1.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Green Tea <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Coffee <span className="menu-line" /> <span>$3.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Hot Chocolate <span className="menu-line" /> <span>$4.50</span></li>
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

        {/* 5. Dessert Combos */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/11.svg" alt="Dessert Combo" />
              <div className="cont">
                <h3>Dessert Combos</h3>
                <p>Perfect pairings of sweets and drinks for a complete treat.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Firni & Borhani Combo <span className="menu-line" /> <span>$6.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Rosogolla & Tea Combo <span className="menu-line" /> <span>$5.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Sweet Platter (4 pcs) <span className="menu-line" /> <span>$8.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Family Dessert Box <span className="menu-line" /> <span>$15.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Lassi & Firni Combo <span className="menu-line" /> <span>$7.99</span></li>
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