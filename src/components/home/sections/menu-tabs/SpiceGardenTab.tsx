import Link from "next/link";

export default function SpiceGardenTab() {
  return (
    <div id="6" className="tab-pane fade">
      <div className="row g-4">

        {/* 1. Beef Curries */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/07.svg" alt="Beef Curry" />
              <div className="cont">
                <h3>Beef Specialties</h3>
                <p>Rich and flavorful beef curries cooked with traditional spices.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Beef Rezala <span className="menu-line" /> <span>$11.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Bhuna <span className="menu-line" /> <span>$11.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Korma <span className="menu-line" /> <span>$12.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Beef Nihari <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Beef Achari <span className="menu-line" /> <span>$12.50</span></li>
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

        {/* 2. Chicken Curries */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/08.svg" alt="Chicken Curry" />
              <div className="cont">
                <h3>Chicken Curries</h3>
                <p>Tender chicken cooked in rich and aromatic gravies.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Chicken Rezala <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Chicken Korma <span className="menu-line" /> <span>$10.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chicken Curry <span className="menu-line" /> <span>$9.99</span></li>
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

        {/* 3. Mutton & Special Curries */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/09.svg" alt="Mutton Curry" />
              <div className="cont">
                <h3>Mutton Specialties</h3>
                <p>Premium mutton dishes slow-cooked for maximum flavor.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Mutton Rezala <span className="menu-line" /> <span>$14.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mutton Korma <span className="menu-line" /> <span>$13.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mutton Rogan Josh <span className="menu-line" /> <span>$15.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Mutton Bhuna <span className="menu-line" /> <span>$14.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Mutton Nihari <span className="menu-line" /> <span>$16.99</span></li>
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

        {/* 4. Vegetable Curries */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/10.svg" alt="Veg Curry" />
              <div className="cont">
                <h3>Vegetable Curries</h3>
                <p>Fresh vegetables cooked in traditional spice blends.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Mixed Vegetable Curry <span className="menu-line" /> <span>$7.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Aloo Gobi <span className="menu-line" /> <span>$8.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Paneer Butter Masala <span className="menu-line" /> <span>$10.99</span></li>
            </ul>
            <ul className="menu-box">
              <li>Dal Makhani <span className="menu-line" /> <span>$7.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Chana Masala <span className="menu-line" /> <span>$7.50</span></li>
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

        {/* 5. Rice & Breads */}
        <div className="col-xl-4 col-lg-6 col-md-6">
          <div className="menu-highlight-box-items-9">
            <div className="menu-items">
              <img src="/assets/img/home-9/icon/11.svg" alt="Rice & Bread" />
              <div className="cont">
                <h3>Rice & Breads</h3>
                <p>Perfect companions for your rich and flavorful curries.</p>
              </div>
            </div>
            <ul className="menu-box bg-box">
              <li>Plain Rice <span className="menu-line" /> <span>$2.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Jeera Rice <span className="menu-line" /> <span>$4.50</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Butter Naan <span className="menu-line" /> <span>$3.50</span></li>
            </ul>
            <ul className="menu-box">
              <li>Garlic Naan <span className="menu-line" /> <span>$3.99</span></li>
            </ul>
            <ul className="menu-box bg-box">
              <li>Tandoori Roti <span className="menu-line" /> <span>$2.99</span></li>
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