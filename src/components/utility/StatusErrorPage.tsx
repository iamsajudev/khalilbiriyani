import Link from "next/link";

type StatusErrorPageProps = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  style?: "style-2";
};

export default function StatusErrorPage({
  image,
  imageAlt,
  title,
  description,
  style,
}: StatusErrorPageProps) {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <section className="coming-soon-section">
          <div className="container">
            <div className={`error-wrapper-2${style ? ` ${style}` : ""}`}>
              <div className="thumb">
                <img src={image} alt={imageAlt} />
              </div>
              <div className={`content${style ? " mt-0" : ""}`}>
                <h1>{title}</h1>
                <p>{description}</p>
                <Link href="/" className="theme-btn small-btn">
                  <i className="fa-solid fa-arrow-left" /> Back To Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
