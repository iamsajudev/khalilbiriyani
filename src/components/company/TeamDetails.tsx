import Link from "next/link";

export default function TeamDetails() {
  return (
    <section className="team-details-section section-padding fix">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="team-details-image fix">
              <img
                data-speed=".8"
                src="/assets/img/inner/team-details-01.jpg"
                alt="img"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="team-details-content">
              <span className="top-text wow fadeInUp">CEO, Founder</span>
              <h2 className="wow fadeInUp" data-wow-delay=".2s">Willam Carter</h2>
              <p className="team-text wow fadeInUp" data-wow-delay=".3s">
                He whimsically named Egg Canvas is the brainchild of Erica Choi,
                a design director and photo Sit amet consect velit integer
                tincidunt scelerisque volutpat neque fermeny massa lacus.
              </p>
              <div className="progress-area">
                <div className="progress-wrap">
                  <div className="pro-items wow fadeInUp" data-wow-delay=".4s">
                    <div className="pro-head">
                      <p className="title">Finance Consulting</p>
                      <span className="point">75%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-value" />
                    </div>
                  </div>
                  <div className="pro-items wow fadeInUp" data-wow-delay=".5s">
                    <div className="pro-head">
                      <p className="title">Business Strategy</p>
                      <span className="point">80%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-value style-two" />
                    </div>
                  </div>
                </div>
              </div>
              <ul className="wow fadeInUp" data-wow-delay=".6s">
                <li>
                  <div className="icon"><i className="fa-solid fa-phone" /></div>
                  <p><Link href="tel:+12388544329520">+(123) 8854-432-9520</Link></p>
                </li>
                <li>
                  <div className="icon"><i className="fa-solid fa-location-dot" /></div>
                  <p>3770 Hidden Meadow Drive Venturia, ND 58489</p>
                </li>
                <li>
                  <div className="icon"><i className="fa-solid fa-envelope" /></div>
                  <p><Link href="mailto:yourname@example.com">yourname@example.com</Link></p>
                </li>
              </ul>
              <h3 className="wow fadeInUp" data-wow-delay=".7s">About Me</h3>
              <p className="mt-3 wow fadeInUp" data-wow-delay=".8s">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Mauris
                nullam the as integer quam dolor nunc semper. Ornare non nulla
                faucibus pulvinar vulputate neque.
              </p>
              <p className="mt-4 wow fadeInUp" data-wow-delay=".9s">
                The as Suscipit tristique nam enim mauris consectetur as platea.
                The Cras aliquet accumsan. Egestas ut eget egestas as ultrices
                diam. Sem fusce pretium ultrices that mauris magnis as nunc.Malesuada commodo pellente in pretium tincidunt.
              </p>
              <h4 className="wow fadeInUp" data-wow-delay=".9s">
                Few Reasons for Expert
              </h4>
              <div className="list-items wow fadeInUp" data-wow-delay=".9s">
                <ul>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}Leadership Development</li>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}M.D. of Business Degrees</li>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}Best Quality Services</li>
                </ul>
                <ul>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}Best Training</li>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}Meet the Deadlines</li>
                  <li><img src="/assets/img/inner/check-icon.svg" alt="img" />{" "}Experience Certificate</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
