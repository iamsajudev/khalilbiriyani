"use client";

import { useState, type FormEvent } from "react";
import { useContactStore } from "@/stores/contact-store";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const submitContact = useContactStore((state) => state.submitContact);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    submitContact({
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    });
    setSubmitted(true);
    form.reset();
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
              <input type="text" name="subject" placeholder="Subject (optional)" />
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
        <p role="status">
          Demo message saved for this session only. It has not been sent to the
          restaurant.
        </p>
      )}
    </>
  );
}
