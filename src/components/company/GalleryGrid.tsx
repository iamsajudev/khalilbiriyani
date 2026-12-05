const galleryImages = [
  "g-1.jpg",
  "g-2.jpg",
  "g-3.jpg",
  "g-4.jpg",
  "g-5.jpg",
  "g-6.jpg",
  "g-7.jpg",
  "g-8.jpg",
  "g-9.jpg",
  "g-10.jpg",
  "g-11.jpg",
  "g-12.jpg",
  "g-13.jpg",
  "g-14.jpg",
];

function GalleryImage({
  image,
  className,
}: {
  image: string;
  className?: string;
}) {
  return (
    <div className={`gallery-iamge5${className ? ` ${className}` : ""}`}>
      <img src={`/assets/img/home-4/${image}`} alt="img" />
    </div>
  );
}

export default function GalleryGrid() {
  return (
    <div className="gallery-section-5 fix section-padding">
      <div className="container">
        <div className="row g-3">
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="row g-3">
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[0]} className="mb-3" />
                <GalleryImage image={galleryImages[1]} className="mb-3" />
                <GalleryImage image={galleryImages[2]} />
              </div>
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[3]} className="mb-3" />
                <GalleryImage image={galleryImages[4]} className="mb-3" />
                <GalleryImage image={galleryImages[5]} />
              </div>
            </div>
            <GalleryImage image={galleryImages[12]} className="mt-3" />
          </div>
          <div className="col-xl-6 col-lg-6 col-md-6">
            <div className="row">
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[6]} className="mb-3" />
              </div>
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[7]} className="mb-3" />
              </div>
            </div>
            <GalleryImage image={galleryImages[8]} className="mb-3" />
            <div className="row g-3">
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[9]} className="mb-3" />
                <GalleryImage image={galleryImages[13]} />
              </div>
              <div className="col-xl-6">
                <GalleryImage image={galleryImages[11]} className="mb-3" />
                <GalleryImage image={galleryImages[10]} className="mb-3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
