"use client";

import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";

type FAQ = {
  id: string;
  question: string;
  answer: string;
};

const delays = [".2s", ".4s", ".6s", ".8s", ".9s"];

export default function FAQAccordion() {
  const [questions, setQuestions] = useState<FAQ[]>([]);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    void apiRequest<unknown>("faq")
      .then((payload) => {
        if (cancelled) return;

        const rows = unwrapData<unknown[]>(payload);
        const faqs = Array.isArray(rows)
          ? rows.flatMap((value, index) => {
              if (!value || typeof value !== "object") return [];
              const faq = value as Record<string, unknown>;
              const question = faq.question ?? faq.title;
              const answer = faq.answer ?? faq.content;
              if (typeof question !== "string" || typeof answer !== "string") {
                return [];
              }

              return [{
                id: String(faq.id ?? faq.slug ?? index),
                question,
                answer,
              }];
            })
          : [];

        setQuestions(faqs);
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load frequently asked questions.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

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
          {error && <p role="alert">{error}</p>}
          {loading && <p role="status">Loading frequently asked questions...</p>}
          {!loading && !error && questions.length === 0 && (
            <p>No published frequently asked questions are available.</p>
          )}
          <ul className="accordion-box">
            {questions.map((question, index) => {
              const isOpen = openQuestion === index;
              const contentId = `faq-answer-${index + 1}`;

              return (
                <li
                  className={`accordion block${isOpen ? " active-block" : ""} wow fadeInUp`}
                  data-wow-delay={delays[index % delays.length]}
                  key={question.id}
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
                    {question.question}
                    <div className="icon fa-regular fa-plus" aria-hidden="true" />
                  </div>
                  <div
                    className={`acc-content${isOpen ? " current" : ""}`}
                    id={contentId}
                  >
                    <div className="content">
                      <div className="text">{question.answer}</div>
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
