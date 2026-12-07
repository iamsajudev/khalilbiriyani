import mockData from "@/data/mock-data.json";

const socialIcons: Record<string, string> = {
  Facebook: "fa-brands fa-facebook-f",
  TikTok: "fa-brands fa-tiktok",
  Instagram: "fa-brands fa-instagram",
};

export default function Index4Brands() {
  return (
    <section
      className="brand-section-4 fix"
      aria-label="Khalil Biryani House official social channels"
    >
      <div className="container">
        <div className="brand-wrapper-3">
          <div className="row justify-content-center align-items-center">
            {mockData.company.socialLinks.map((socialLink) => (
              <div className="col-4 col-sm-3 col-lg-2" key={socialLink.name}>
                <a
                  className="brand-image text-center"
                  href={socialLink.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Follow Khalil Biryani House on ${socialLink.name}`}
                >
                  <i
                    className={socialIcons[socialLink.name] ?? "fa-solid fa-link"}
                    aria-hidden="true"
                  />
                  <span>{socialLink.name}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
