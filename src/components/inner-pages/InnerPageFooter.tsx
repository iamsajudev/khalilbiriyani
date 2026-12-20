import SiteFooter from "@/components/layout/SiteFooter";
import mockData from "@/data/mock-data.json";
import Link from "next/link";

export function NewsletterSection() {
  return (
    <section className="cta-section-4 section-padding pb-0 bg-white">
      <div className="container">
        <div className="row g-6">
          <div className="cta-from-content">
            <div className="section-title text-center mb-0">
              <span className="sub-title">Catering</span>
              <h2 className="sec_title">Planning a special event?</h2>
              <div className="sec-line mt-3 mb-4">
                <img src="/assets/img/home-1/sec-line.png" alt="" />
              </div>
              <p>
                Ask about catering for family celebrations, office gatherings,
                weddings, and special events.
              </p>
            </div>
            <div className="content">
              <Link
                href={mockData.company.cateringUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn"
              >
                View catering information
                <i className="fa-regular fa-arrow-right" />
              </Link>Link
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InnerPageFooter() {
  return (
    <>
      <NewsletterSection />
      <SiteFooter />
    </>
  );
}
