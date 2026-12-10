import Link from "next/link";

export default function SushiBarTab() {
  return (
    <div id="4" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Classic Tehari */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Beef Tehari" />
              <div className="cont">
                <h3>Classic Beef Tehari</h3>
                <p>Spicy and flavorful beef tehari, slow-cooked to perfection.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Tehari (Regular) <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Tehari (Large) <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Special Beef Tehari <span className="menu-line" /> <span>$15.99</span></li>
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

        {/* 2. Premium Tehari Cuts */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Premium Tehari" />
              <div className="cont">
                <h3>Premium Tehari Cuts</h3>
                <p>Select cuts of beef cooked with aromatic spices and ghee.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Nalli Tehari <span className="menu-line" /> <span>$16.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Sirloin Tehari <span className="menu-line" /> <span>$18.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Tongue Tehari <span className="menu-line" /> <span>$17.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Bone Marrow Tehari <span className="menu-line" /> <span>$19.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Premium Mixed Tehari <span className="menu-line" /> <span>$22.99</span></li>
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

        {/* 3. Tehari Combos */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Tehari Combos" />
              <div className="cont">
                <h3>Tehari Combos</h3>
                <p>Perfect meal combinations to satisfy your cravings.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Tehari + Borhani + Salad <span className="menu-line" /> <span>$14.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Tehari + Kebab + Borhani <span className="menu-line" /> <span>$18.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Tehari + Firni + Drinks <span className="menu-line" /> <span>$16.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Double Meat Tehari Combo <span className="menu-line" /> <span>$21.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Family Tehari Feast <span className="menu-line" /> <span>$45.99</span></li>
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
                <p>Add-ons to make your tehari experience even better.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Extra Beef Curry <span className="menu-line" /> <span>$5.99</span></li>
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

      </div>
    </div>
  );
}