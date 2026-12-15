import Link from "next/link";

export default function AllRestaurantsTab() {
  return (
    <div id="1" className="tab-pane fade show active">
      <div className="row g-4">
        
        {/* 1. Signature Biryani */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Biryani Icon" />
              <div className="cont">
                <h3>Signature Biryani</h3>
                <p>Authentic flavors cooked with premium chinigura rice and tender meat.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Kacchi Biryani <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Biryani <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Tehari <span className="menu-line" /> <span>$11.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Morog Polao <span className="menu-line" /> <span>$11.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mutton Biryani <span className="menu-line" /> <span>$14.99</span></li>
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

        {/* 2. Kebab & Grill */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Kebab Icon" />
              <div className="cont">
                <h3>Kebab & Grill</h3>
                <p>Smoky, juicy, and perfectly charred traditional grilled items.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Seekh Kebab <span className="menu-line" /> <span>$8.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Tikka <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Boti <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Malai Kebab <span className="menu-line" /> <span>$9.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mixed Grill Platter <span className="menu-line" /> <span>$18.99</span></li>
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

        {/* 3. Traditional Curries */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Curry Icon" />
              <div className="cont">
                <h3>Traditional Curries</h3>
                <p>A perfect harmony of rich spices, slow-cooked to perfection.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Rezala <span className="menu-line" /> <span>$11.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mutton Korma <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Roast <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Bhuna <span className="menu-line" /> <span>$11.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Nihari <span className="menu-line" /> <span>$12.99</span></li>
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

        {/* 4. Appetizers */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Appetizer Icon" />
              <div className="cont">
                <h3>Appetizers</h3>
                <p>Start your meal with our crispy and savory bite-sized delights.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Chicken Samosa <span className="menu-line" /> <span>$4.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Vegetable Roll <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Pakora <span className="menu-line" /> <span>$5.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Aloo Chop <span className="menu-line" /> <span>$3.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Piyaju <span className="menu-line" /> <span>$2.99</span></li>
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

        {/* 5. Rice & Sides */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/11.svg" alt="Rice Icon" />
              <div className="cont">
                <h3>Rice & Sides</h3>
                <p>Perfectly cooked aromatic rice and flavorful side dishes.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Plain Polao <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Jeera Rice <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Vegetable Khichuri <span className="menu-line" /> <span>$6.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Naan Bread <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Raita <span className="menu-line" /> <span>$2.99</span></li>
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

        {/* 6. Desserts & Drinks */}
        <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/12.svg" alt="Drinks Icon" />
              <div className="cont">
                <h3>Desserts & Drinks</h3>
                <p>Sweet treats and refreshing traditional beverages to complete your meal.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Shahi Firni <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Rosogolla <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Borhani <span className="menu-line" /> <span>$2.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mango Lassi <span className="menu-line" /> <span>$3.99</span></li>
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