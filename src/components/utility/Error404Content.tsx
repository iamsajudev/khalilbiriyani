import Link from "next/link";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function Error404Content() {
  return (
    <>
      <PageBreadcrumb title="Error 404" />
      <section className="error-section fix section-padding">
        <div className="shape-1 d-none d-xxl-block float-bob-y">
          <img src="/assets/img/inner/404-shape-1.png" alt="img" />
        </div>
        <div className="shape-2 d-none d-xxl-block float-bob-x">
          <img src="/assets/img/inner/404-shape-2.png" alt="" />
        </div>
        <div className="shape-3 d-none d-xxl-block float-bob-y">
          <img src="/assets/img/inner/404-shape-3.png" alt="" />
        </div>
        <div className="shape-4 d-none d-xxl-block float-bob-y">
          <img src="/assets/img/inner/404-shape-4.png" alt="" />
        </div>
        <div className="shape-5 d-none d-xxl-block float-bob-x">
          <img src="/assets/img/inner/404-shape-5.png" alt="" />
        </div>
        <div className="container">
          <div className="error-items">
            <div className="thumb wow fadeInUp" data-wow-delay=".3s">
              <img src="/assets/img/404.png" alt="img" />
            </div>
            <div className="content">
              <h2 className="hero_title wow fadeInUp" data-wow-delay=".2s">
                Page not found
              </h2>
              <p className="wow fadeInUp" data-wow-delay=".4s">
                The page you are looking for does not exist. It may have been
                moved, or removed altogether. Perhaps you can return back to the
                site&apos;s homepage and see if you can find what you are looking
                for.
              </p>
              <Link href="/" className="theme-btn small-btn">
                Go to Homepage <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <InstagramStrip />
      <InnerPageFooter />
      <InnerPageInteractions />
    </>
  );
}
