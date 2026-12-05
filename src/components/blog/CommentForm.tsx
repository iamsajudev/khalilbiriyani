"use client";

import { useState, type FormEvent } from "react";

export default function CommentForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="comment-form-wrap" id="comment-form">
      <h3>Leave a Comments</h3>
      <form action="#" method="POST" onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="form-clt">
              <input type="text" name="name" placeholder="Your Name" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="form-clt">
              <input type="text" name="email" placeholder="Your Email" />
            </div>
          </div>
          <div className="col-lg-12">
            <div className="form-clt">
              <textarea name="message" placeholder="Write Message" />
            </div>
          </div>
          <div className="col-lg-6">
            <button type="submit" className="theme-btn">
              Leave A Comment <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>
      </form>
      {submitted && <p role="status">Your comment has been submitted.</p>}
    </div>
  );
}
