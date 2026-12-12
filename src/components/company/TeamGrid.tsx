import Link from "next/link";

const chefs = [
  { name: "Jonathan Bean", image: "team-01.jpg", delay: ".2s" },
  { name: "Mike Fermalin", image: "team-02.jpg", delay: ".4s" },
  { name: "Shikhon Islam", image: "team-03.jpg", delay: ".6s" },
  { name: "Sarah Morgan", image: "team-04.jpg", delay: ".8s" },
  { name: "Jonathan Sophia", image: "team-05.jpg", delay: ".2s" },
  { name: "David Fermalin", image: "team-06.jpg", delay: ".4s" },
  { name: "William Mariam", image: "team-07.jpg", delay: ".6s" },
  { name: "Sarah Devid", image: "team-08.jpg", delay: ".8s" },
];

function ChefCard({
  name,
  image,
  delay,
}: (typeof chefs)[number]) {
  const imagePath = `/assets/img/home-2/${image}`;

  return (
    <div
      className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
      data-wow-delay={delay}
    >
      <div className="team-card-items-2">
        <div className="thumb">
          <img src={imagePath} alt="img" />
          <img src={imagePath} alt="img" />
          <ul className="team-icon d-flex justify-content-center align-items-center">
            <li><Link href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></Link></li>
            <li><Link href="#" aria-label="Twitter"><i className="fab fa-twitter" /></Link></li>
            <li><Link href="#" aria-label="Dribbble"><i className="fab fa-dribbble" /></Link></li>
            <li><Link href="#" aria-label="Instagram"><i className="fab fa-instagram" /></Link></li>
          </ul>
        </div>
        <div className="content">
          <h2 className="title">
            <Link href="/team-details">{name}</Link>
          </h2>
          <p>Burger Chiefs</p>
        </div>
      </div>
    </div>
  );
}

export default function TeamGrid() {
  return (
    <section className="team-section-two fix section-padding">
      <div className="shape float-bob-y">
        <img src="/assets/img/home-2/shape12.png" alt="img" />
      </div>
      <div className="container">
        <div className="row g-4">
          {chefs.map((chef) => <ChefCard key={chef.image} {...chef} />)}
        </div>
      </div>
    </section>
  );
}
