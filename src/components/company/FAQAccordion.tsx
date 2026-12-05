"use client";

import { useState } from "react";

const questions = [
  "How does this work?",
  "Can I order from different restaurant at the same time?",
  "Some menus are missing on a restaurant page?",
  "Can I choose which cause to support?",
  "How do I know my order is used properly?",
  "Some menus are missing on a restaurant page?",
  "Does your pizza contain peanuts or peanut oil?",
  "Are your menu prices the same as those at the restaurant?",
  "Can I choose a specific cause to support?",
  "Are your doughs vegan or vegetarian friendly?",
];

const delays = [".2s", ".4s", ".6s", ".8s", ".9s", ".2s", ".4s", ".6s", ".8s", ".9s"];
const answer =
  "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don’t look even slightly believable";

export default function FAQAccordion() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenQuestion((current) => current === index ? null : index);
  };

  return (
    <section className="faq-section fix section-padding">
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our FAQ’s
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Frequently Asked Questions
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="faq-items-style-1">
          <ul className="accordion-box">
            {questions.map((question, index) => {
              const isOpen = openQuestion === index;
              const contentId = `faq-answer-${index + 1}`;

              return (
                <li
                  className={`accordion block${isOpen ? " active-block" : ""} wow fadeInUp`}
                  data-wow-delay={delays[index]}
                  key={`${question}-${index}`}
                >
                  <div
                    className={`acc-btn${isOpen ? " active" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => toggleQuestion(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleQuestion(index);
                      }
                    }}
                  >
                    {question}
                    <div className="icon fa-regular fa-plus" aria-hidden="true" />
                  </div>
                  <div
                    className={`acc-content${isOpen ? " current" : ""}`}
                    id={contentId}
                  >
                    <div className="content">
                      <div className="text">{answer}</div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
