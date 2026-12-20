import Link from "next/link";
import { catalogProducts } from "@/components/shop/products";
import { SiteInformationResponse } from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

const featuredDish = catalogProducts.find((product) => product.featured);

export default function PopularRestaurantsSection({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const tagline = settings?.site_motto || "Authentic Bangladeshi Cuisine";
  const description =
    settings?.footer_description ||
    "Authentic Bangladeshi biryani and traditional Mughlai dishes prepared with fresh ingredients and signature spices.";

  const siteUrl = settings?.seo?.site_url?.replace(/\/+$/, "") || "";
  const orderUrl = siteUrl ? `${siteUrl}/shop` : "/shop";
  const isExternal = orderUrl.startsWith("http");

  const fallbackLogo =
    settings?.branding?.site_logo_white ||
    settings?.branding?.site_logo_black ||
    "/assets/img/logo/logo-main.svg";

  return (
    <section className="popular-shop-section-9 section-padding fix">
      <div className="container">
        <div className="section-title text-center style-9 mb-5">
          <span className="sub-title style-9">
            <span>Featured</span> restaurant
          </span>
          <h2 className="tx-title">
            Meet <span>{companyName}</span>
          </h2>
          <p className="mt-3">{description}</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-8">
            <article className="popular-shop-card-items-9">
              <div className="thumb">
                <img
                  src={featuredDish?.image ?? fallbackLogo}
                  alt={
                    featuredDish
                      ? `${featuredDish.name} from ${companyName}`
                      : companyName
                  }
                />
                <span className="popular-tag">{tagline}</span>
              </div>
              <div className="content">
                <h3 className="title">{companyName}</h3>
                <p className="text">{description}</p>
                <div className="price-items">
                  <Link href="/menu" className="theme-btn">
                    Browse menu
                  </Link>
                  <Link
                    href={orderUrl}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    className="theme-btn"
                  >
                    Order online
                  </Link>
                </div>
              </div>
              <div className="line-1">
                <img src="/assets/img/home-9/line-bottom.png" alt="" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}