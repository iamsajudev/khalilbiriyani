import Link from "next/link";

const featuredItem = {
  title: "Shahi Kacchi",
  badge: "HOUSE SIGNATURE",
  stat: "50,000+ Happy Diners",
  image: "/kacchi-biryani.DqqzHMHq_1yYlb2.webp",
  href: "/shop",
};

const firstCategory = {
  title: "Kacchi Biriani",
  count: "25+",
  image: "/category/Kacchi-Biriani.png",
  href: "/shop",
};

const categories = [
  { title: "Morog Polao", count: "18+", image: "/category/Chicken-Biryani-Top.webp", href: "/shop" },
  { title: "Beef Tehari", count: "15+", image: "/category/Beef-Tehari-Side.webp", href: "/shop" },
  { title: "Mutton Rezala", count: "12+", image: "/category/mutton-rezala.png", href: "/shop" },
  { title: "Shahi Firni", count: "10+", image: "/category/Shahi-Firni.webp", href: "/shop" },
  { title: "Borhani & Drinks", count: "20+", image: "/category/Borhani.jpg", href: "/shop" },
  { title: "Kebab & Grill", count: "30+", image: "/category/Kebab-&-Grill.png", href: "/shop" },
  { title: "Family Platters", count: "14+", image: "/category/Family-Platters.png", href: "/shop" },
];

export default function CategorySection() {
  return (
    <section className="shop-category-section-9 section-padding bg-white">
      <div className="shape-1 d-none d-xxl-block float-bob-x">
        <img src="/assets/img/home-9/shape-8.png" alt="" />
      </div>
      <div className="shape-2 d-none d-xxl-block float-bob-y">
        <img src="/assets/img/home-9/shape-9.png" alt="" />
      </div>
      <div className="shape-3 d-none d-xxl-block">
        <img src="/assets/img/home-9/shape-10.png" alt="" />
      </div>
      <div className="shape-4 d-none d-xxl-block">
        <img src="/assets/img/home-9/shape-11.png" alt="" />
      </div>
      <div className="bottom-shape">
        <img src="/assets/img/home-9/bottom-shapes.png" alt="" />
      </div>
      <div className="container container-9">
        <div className="section-title text-center style-9">
          <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
            <span>{"Authentic Taste "}</span>
            {"Of Traditional Recipes"}
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            {"Explore Khalil Biriyani House "}
            <span>{"Specialties"}</span>
          </h2>
          <p className="mt-3">
            {"Savor the rich aroma of slow-cooked spices, tender meat, and premium chinigura rice, "}
            <br />
            {"served piping hot right to your doorstep."}
          </p>
        </div>
        <div className="bg-leyar">
          <img src="/assets/img/home-9/cate-bg.png" alt="" />
        </div>
        <div className="row">
          {/* Left Side: Big Featured Image (Unchanged) */}
          <div className="col-xl-4 wow fadeInUp" data-wow-delay=".3s">
            <div className="shop-category-rights-9">
              <div className="thumb">
                <img
                  src={featuredItem.image}
                  alt={`Signature ${featuredItem.title}`}
                />
                <div className="star">
                  <i className="fa-sharp fa-solid fa-star" />
                  {` ${featuredItem.badge}`}
                </div>
                <div className="content">
                  <h2>{featuredItem.title}</h2>
                  <p className="text">
                    <img src="/assets/img/home-9/icon-1.png" alt="" />
                    {`  ${featuredItem.stat}`}
                  </p>
                  <Link href={featuredItem.href} className="theme-btn">
                    {"Order Now "}
                    <i className="fa-light fa-arrow-up-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Categories Grid (Images Fixed) */}
          <div className="col-xl-8">
            <div className="row">
              {/* First category rendered separately */}
              <div
                className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay=".2s"
              >
                <div className="shop-category-box-9 first-category-card">
                  <div className="thumb">
                    <img
                      src={firstCategory.image}
                      alt={firstCategory.title}
                      className="w-full h-auto max-h-[200px] object-contain mx-auto" // ইমেজ সাইজ ফিক্স
                    />
                  </div>
                  <div className="cate-content">
                    <div className="content">
                      <h2 className="title">{firstCategory.title}</h2>
                      <p>
                        <b>{firstCategory.count}</b>
                        {" Varieties"}
                      </p>
                    </div>
                    <Link href={firstCategory.href} className="icon">
                      <i className="fa-regular fa-arrow-right" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Remaining 7 categories mapped */}
              {categories.map((category, index) => (
                <div
                  className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp"
                  data-wow-delay={`.${(((index + 1) % 4) + 1) * 2}s`}
                  key={category.title}
                >
                  <div className="shop-category-box-9">
                    <div className="thumb">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-auto max-h-[200px] object-contain mx-auto" // ইমেজ সাইজ ফিক্স
                      />
                    </div>
                    <div className="cate-content">
                      <div className="content">
                        <h2 className="title">{category.title}</h2>
                        <p>
                          <b>{category.count}</b>
                          {" Varieties"}
                        </p>
                      </div>
                      <Link href={category.href} className="icon">
                        <i className="fa-regular fa-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="text-center">
          <Link href="/shop" className="theme-btn">
            {"View Full Menu "}
            <i className="fa-light fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}