export default function ContactSection() {
  return (
    <section className="contact-section fix section-padding">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="contact-left-items-1">
              <div className="section-title mb-0">
                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                  Contact Us
                </span>
                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                  Contact for Order
                </h2>
                <div className="sec-line mt-3">
                  <img src="/assets/img/home-1/sec-line.png" alt="img" />
                </div>
              </div>
              <p className="text wow fadeInUp" data-wow-delay=".3s">
                Temperate ocean-bass sea chub unicorn fish treefish eulachon
                Flier, bighe carp Devario shortnose sucker platy smalleye
              </p>
              <div className="number-info wow fadeInUp" data-wow-delay=".5s">
                <p>24/7 Support center</p>
                <h3 className="number">
                  <a href="tel:+17189044450">+1 718-904-4450</a>
                </h3>
              </div>
              <div className="row g-4">
                <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                  <div className="contact-info-box-items active">
                    <h3>Headquater -</h3>
                    <p>
                      4517 Washington Ave. Manch ester, Kentucky 39495
                    </p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                  <div className="contact-info-box-items">
                    <h3>Email Us -</h3>
                    <a href="mailto:hellofodies@gmail.com">hellofodies@gmail.com</a>
                    <a href="mailto:fodies@gmail.com">fodies@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="contact-image-1">
              <img src="/assets/img/home-1/contact-image.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
