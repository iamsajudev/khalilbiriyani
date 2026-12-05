export default function Index3Booking() {
  return (
    <section className={"contact-booking-section-3 fix"}>
      <div className={"container"}>
        <div className={"contact-booking-wrapper-3 bg-cover"} style={{"backgroundImage": "url(/assets/img/home-3/booking-bg.jpg)"}}>
          <div className={"tomato-shape"}>
            <img src={"/assets/img/home-3/tomato-3.png"} alt={"img"} />
          </div>
          <h2>
            Booking Your Table
          </h2>
          <form action={"#"} id={"contact-form"} className={"contact-form-box"}>
            <div className={"row g-4 align-items-center"}>
              <div className={"col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={".3s"}>
                <div className={"form-clt"}>
                  <div className={"form"}>
                    <select className={"single-select w-100"}>
                      <option>
                        01 People
                      </option>
                      <option>
                        02 People
                      </option>
                      <option>
                        03 People
                      </option>
                      <option>
                        04 People
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div className={"col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={".5s"}>
                <div className={"form-clt"}>
                  <input type={"date"} aria-label={"Select date"} />
                </div>
              </div>
              <div className={"col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={".6s"}>
                <div className={"form-clt"}>
                  <div className={"form"}>
                    <select className={"single-select w-100"}>
                      <option>
                        Select time
                      </option>
                      <option>
                        10:00 AM
                      </option>
                      <option>
                        11:00 AM
                      </option>
                      <option>
                        12:00 PM
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div className={"col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={".8s"}>
                <button className={"theme-btn w-100"}>
                   Reserve Table 
                  <i className={"fa-regular fa-arrow-up-right"} />
                </button>
              </div>
            </div>
          </form>
          <p>
             Booking request 
            <span>
              <a href={"tel:+16336547896"}>
                +163 3654 7896
              </a>
            </span>
             or fill out the order form 
          </p>
        </div>
      </div>
    </section>
  );
}
