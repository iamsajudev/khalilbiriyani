export default function HowItWorksSection() {
  return (
    <section className="how-we-section-9 section-padding fix bg-white">
      <div className="left-shape ">
        <img src="/khachi-biriyani-pot.webp" width="200px" alt="img" />
      </div>
      <div className="left-shape-2">
        <img src="/assets/img/home-9/shape-2.png" alt="img" />
      </div>
      <div className="left-shape-3 float-bob-y">
        <img src="/assets/img/home-9/shape-5.png" alt="img" />
      </div>
      <div className="right-shape">
        <img src="/assets/img/home-9/shape-3.png" alt="img" />
      </div>
      <div className="right-shape-2">
        <img src="/pngtree-a-plate-of-beef-or-mutton-biryani-png-image_13300374.png" width="200px" alt="img" />
      </div>
      <div className="right-shape-3 float-bob-y">
        <img src="/assets/img/home-9/shape-6.png" alt="img" />
      </div>
      <div className="left-shape-4 float-bob-y">
        <img src="/assets/img/home-9/shape-7.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center style-9">
          <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
            <span>{"Simple Step’s"}</span>
            {"With Enjoy Your Food’s"}
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            {"How We "}
            <span>{"Serve You"}</span>
          </h2>
          <p>
            {"Enjoy your meals with these simple steps: savor each bite, try new flavors, and share your "}
            <br />
            {" food experiences with friends for a delightful dining adventure."}
          </p>
        </div>
        <div className="how-we-wrapper-9">
          <div className="line-shape">
            <img src="/assets/img/home-9/line-1.png" alt="img" />
          </div>
          <div className="line-shape-2">
            <img src="/assets/img/home-9/line-1.png" alt="img" />
          </div>
          <div className="line-shape-3">
            <img src="/assets/img/home-9/line-1.png" alt="img" />
          </div>
          {[
            {
              title: "Choose Your Food",
              text: "Select the option that you like the most from the choices available to you.",
              image: "h-1.png",
            },
            {
              title: "Place Your Order",
              text: "Select your favorite dishes and place your order for a delicious meal today!",
              image: "order.png",
            },
            {
              title: "Fast Delivery",
              text: "Enjoy quick and convenient fast food delivery right to your doorstep.",
              image: "delevary.png",
            },
            {
              title: "Enjoy & Savor",
              text: "Order quick fast food delivery and relish every bite of your delicious meal!",
              image: "savor.png",
            },
          ].map((step, index) => (
            <div
              className="how-we-item-9 wow fadeInUp"
              data-wow-delay={`.${(index + 1) * 2}s`}
              key={step.title}
            >
              <div className="image">
                <img src={`/assets/img/home-9/${step.image}`} alt="img" />
                {" "}
                <span className="number">{index + 1}</span>
              </div>
              <div className="content">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="how-we-bottom wow fadeInUp" data-wow-delay=".3s">
          <div className="icon-item">
            <img src="/assets/img/home-9/icon/01.svg" alt="img" />
            <h4>{"Secure "}<br />{" Payments"}</h4>
          </div>
          <div className="icon-item">
            <img src="/assets/img/home-9/icon/02.svg" alt="img" />
            <h4>{"Live Order "}<br />{" Tracking"}</h4>
          </div>
          <div className="icon-item">
            <img src="/assets/img/home-9/icon/03.svg" alt="img" />
            <h4>{"Light Fast "}<br />{" Delivery"}</h4>
          </div>
          <div className="icon-item border-0 pe-0">
            <img src="/assets/img/home-9/icon/04.svg" alt="img" />
            <h4>{"24/7 "}<br />{" Support"}</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
