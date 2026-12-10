import Link from "next/link";

export default function BBQGrillTab() {
  return (
    <div id="5" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Beef Kebab */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Beef Kebab" />
              <div className="cont">
                <h3>Beef Kebab</h3>
                <p>Premium cuts of beef marinated in traditional spices and grilled.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Seekh Kebab <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Boti Kebab <span className="menu-line" /> <span>$11.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Tikka <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Chapli Kebab <span className="menu-line" /> <span>$8.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Kofta Kebab <span className="menu-line" /> <span>$10.50</span></li>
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

        {/* 2. Chicken Kebab */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Chicken Kebab" />
              <div className="cont">
                <h3>Chicken Kebab</h3>
                <p>Tender chicken pieces grilled to perfection with aromatic spices.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Chicken Tikka <span className="menu-line" /> <span>$8.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Malai Kebab <span className="menu-line" /> <span>$9.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Seekh Kebab <span className="menu-line" /> <span>$8.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Reshmi Kebab <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Hariyali Kebab <span className="menu-line" /> <span>$9.50</span></li>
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

        {/* 3. Tandoori Specials */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Tandoori" />
              <div className="cont">
                <h3>Tandoori Specials</h3>
                <p>Smoky and flavorful dishes cooked in a traditional clay oven.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Tandoori Chicken (Half) <span className="menu-line" /> <span>$9.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Tandoori Chicken (Full) <span className="menu-line" /> <span>$17.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Tandoori Leg <span className="menu-line" /> <span>$5.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Tandoori Prawns <span className="menu-line" /> <span>$14.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Tandoori Fish <span className="menu-line" /> <span>$13.99</span></li>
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

        {/* 4. Platters & Sides */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Platters" />
              <div className="cont">
                <h3>Platters & Sides</h3>
                <p>Perfect combinations to share with family and friends.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Mixed Grill Platter <span className="menu-line" /> <span>$24.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Kebab Platter <span className="menu-line" /> <span>$18.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Kebab Platter <span className="menu-line" /> <span>$16.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Naan & Hummus <span className="menu-line" /> <span>$4.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Grilled Vegetables <span className="menu-line" /> <span>$5.99</span></li>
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