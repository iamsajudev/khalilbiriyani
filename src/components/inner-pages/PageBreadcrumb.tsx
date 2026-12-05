import Link from "next/link";

export default function PageBreadcrumb({
  title,
  breadcrumbLabel = title,
}: {
  title: string;
  breadcrumbLabel?: string;
}) {
  return (
    <div
      className="breadcrumb-wrapper hero-ptb image-distortion p-relative z-index-1"
      style={{ backgroundImage: "url('/assets/img/breadcrumb-bg.jpg')" }}
    >
      <div className="shape-1 d-none d-xl-block">
        <img src="/assets/img/shape-1.png" alt="img" />
      </div>
      <div className="girl-shape d-none d-xl-block">
        <img src="/assets/img/girl-image.png" alt="img" />
      </div>
      <div className="bottom-shape">
        <img src="/assets/img/bottom-shape.png" alt="img" />
      </div>
      <div className="container">
        <div className="page-heading">
          <div className="breadcrumb-sub-title">
            <h1 className="breadcrumb-title text-white split-title">{title}</h1>
          </div>
          <ul className="breadcrumb-items wow fadeInUp" data-wow-delay=".5s">
            <li>
              <Link href="/">Home Page</Link>
            </li>
            <li>
              <i className="fa-regular fa-chevrons-right" />
            </li>
            <li>{breadcrumbLabel}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
