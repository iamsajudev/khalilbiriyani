import Link from "next/link";

const photos = Array.from({ length: 9 }, (_, index) => `instagram-image-${index + 1}.jpg`);
const groups = ["first", "second", "third"];

export default function InstagramStrip() {
  return (
    <div className="instagram-section fix pb-3">
      <div className="marquee">
        {groups.map((group) => (
          <div className="marquee-group" key={group}>
            {photos.map((photo) => (
              <div className="instagram-image" key={photo}>
                <img
                  src={`/assets/img/home-2/${photo}`}
                  alt="img"
                  className="hover-img"
                />
                <img
                  src={`/assets/img/home-2/${photo}`}
                  alt="img"
                  className="hover-img"
                />
                <Link href="#" className="icon" aria-label="View on Instagram">
                  <img src="/assets/img/home-2/instagram.png" alt="img" />
                </Link>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
