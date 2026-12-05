const milestones = [
  { year: "1960", title: "The Beginning Time", image: "history-01.jpg", side: "image-first" },
  { year: "1980", title: "Golden Time!", image: "history-02.jpg", side: "image-last" },
  { year: "2000", title: "Starting the New Era", image: "history-03.jpg", side: "image-first" },
  { year: "2020", title: "Online Order", image: "history-04.jpg", side: "image-last" },
  { year: "2023", title: "2,500th the Branch Store", image: "history-05.jpg", side: "image-first" },
  { year: "2026", title: "70 Years Celebrating", image: "history-06.jpg", side: "image-last" },
];

const milestoneText =
  "Time flies when you do what you love. We know because we’ve been making great pizza since 1967. Along the way, we’ve grown to more than 750 restaurants from coast to coast, becoming a trusted brand and leader in the foodservice industry.";

export function HistoryIntro() {
  return (
    <section className="history-top-section section-padding fix">
      <div className="shape-1">
        <img src="/assets/img/inner/history-shape-1.png" alt="" />
      </div>
      <div className="shape-2">
        <img src="/assets/img/inner/history-shape-2.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Best Food Menu
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Delivering Awesome Since 1960
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
          <p>
            Time flies when you do what you love. We know because we’ve been
            making great pizza since 1967. Along the way, we’ve grown to more
            than 750 restaurants from coast to coast, becoming a trusted brand
            and leader in the foodservice industry. We’re proud of the quality
            food we make – and the difference we make in communities across
            Canada. We’ve made a lot of pies and memories over the years. Find
            out what goes into both!
          </p>
          <div className="client-img mt-5">
            <img src="/assets/img/inner/history-client-01.png" alt="" />
          </div>
          <div className="client-sing mt-4">
            <img src="/assets/img/inner/history-client-sing.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Milestone({ year, title, image, side }: (typeof milestones)[number]) {
  const content = (
    <div className="content">
      <h3 className="title">{title}</h3>
      <p>{milestoneText}</p>
    </div>
  );
  const yearIcon = (
    <div className={`year-icon${side === "image-last" ? " style-2" : ""}`}>
      {year}
    </div>
  );
  const thumb = (
    <div className="thumb">
      <img src={`/assets/img/inner/${image}`} alt="" />
    </div>
  );

  return (
    <div className={`history-food-list-items${year === "2026" ? " mb-0" : ""}`}>
      {side === "image-first" ? (
        <>{thumb}{yearIcon}{content}</>
      ) : (
        <>{content}{yearIcon}{thumb}</>
      )}
    </div>
  );
}

export function HistoryTimeline() {
  return (
    <section className="history-food-list section-padding fix pt-0">
      <div className="container">
        <div className="history-food-list-wrap">
          {milestones.map((milestone) => (
            <Milestone key={milestone.year} {...milestone} />
          ))}
        </div>
      </div>
    </section>
  );
}
