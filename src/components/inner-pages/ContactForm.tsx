"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <form id="contact-form" className="contact-form-box" onSubmit={handleSubmit}>
        <div className="row g-4 align-items-center justify-content-center">
          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
            <div className="form-clt">
              <input type="text" name="name" placeholder="Name" required />
            </div>
          </div>
          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="form-clt">
              <input type="email" name="email" placeholder="Your email" required />
            </div>
          </div>
          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
            <div className="form-clt">
              <input type="tel" name="phone" placeholder="Phone number" />
            </div>
          </div>
          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="form-clt">
              <input type="text" name="subject" placeholder="Select Subject" />
            </div>
          </div>
          <div className="col-lg-12 wow fadeInUp" data-wow-delay=".6s">
            <div className="form-clt">
              <input type="text" name="subject-details" placeholder="Your subject" />
            </div>
          </div>
          <div className="col-lg-12 wow fadeInUp" data-wow-delay=".8s">
            <div className="form-clt">
              <textarea name="message" placeholder="Your message..." required />
            </div>
          </div>
          <div className="col-lg-12 wow fadeInUp" data-wow-delay=".9s">
            <div className="contact-button">
              <button type="submit" className="theme-btn">
                Submit Now <i className="far fa-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </form>
      {submitted && (
        <p role="status">The contact form is not connected to a mail service yet.</p>
      )}
    </>
  );
}
