import Link from "next/link";

export default function AllRestaurantsTab() {
  return (
    <div id={"1"} className={"tab-pane fade show active"}>
      <div className={"row g-4"}>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".3s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/07.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Signature Rolls"}
                </h3>
                <p>
                  {"We have options for every palate and budget. Taste quality."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Dragon Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Rainbow Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Volcano Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"California Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Spicy Tuna Rol "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".5s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/08.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Nigiri & Sashimi"}
                </h3>
                <p>
                  {"We have options for every palate and budget. Taste quality."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Tuna Nigiri "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Salmon Nigiri "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Eel Nigiri "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Octopus Sashimi "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Yellowtail Nigiri "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".7s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/09.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Chef’s Special Rolls"}
                </h3>
                <p>
                  {"We have options for every palate and budget. Taste quality."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Samurai Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Zen Garden Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Firecracker Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Ocean Breeze Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"King’s Feast Roll "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".3s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/10.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Appetizers"}
                </h3>
                <p>
                  {"Start your meal with bold Thai flavors in bite-sized delights."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Spring Rolls "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Chicken Satay "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Crispy Shrimp Wontons "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Papaya Salad "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Fried Tofu Bites "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".5s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/11.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Curries & Soups"}
                </h3>
                <p>
                  {"A perfect harmony of spice, sweetness, and savory goodness."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Tom Yum Goong "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Green Curry "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Massaman Curry "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Panang Curry "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Tom Kha Gai "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className={"col-xl-4 col-lg-6 col-md-6 wow fadeInUp"} data-wow-delay={".7s"}>
          <div className={"menu-highlight-box-items-9"}>
            <div className={"menu-items"}>
              <img src={"/assets/img/home-9/icon/12.svg"} alt={"img"} />
              <div className={"cont"}>
                <h3>
                  {"Noodles & Stir-fried"}
                </h3>
                <p>
                  {"Satisfy your cravings with expertly crafted Thai classics."}
                </p>
              </div>
            </div>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Pad Thai "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$30.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Drunken Noodles "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$40.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Thai Basil Chicken "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$35.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box"}>
              <li>
                {"Pad See Ew "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <ul className={"menu-box bg-box"}>
              <li>
                {"Thai Fried Rice "}
                <span className={"menu-line"} />
                {" "}
                <span>
                  {"$25.00"}
                </span>
              </li>
            </ul>
            <Link href={"/shop-details"} className={"link-btn"}>
              <span className={"text"}>
                <span className={"text-default"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
                {" "}
                <span className={"text-hover"}>
                  {"Book Now  "}
                  <i className={"fa-regular fa-arrow-right"} />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
