"use client";

import { useState, type FormEvent } from "react";

export default function OrderTrackingForm() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleCancel = () => {
    setOrderId("");
    setEmail("");
    setSubmitted(false);
  };

  return (
    <section className="order-tracking fix section-padding">
      <div className="shape-1 d-none d-xxl-block">
        <img src="/assets/img/s-1.png" alt="" />
      </div>
      <div className="shape-2 d-none d-xxl-block">
        <img src="/assets/img/s-2.png" alt="" />
      </div>
      <div className="shape-3 d-none d-xxl-block">
        <img src="/assets/img/s3.png" alt="" />
      </div>
      <div className="shape-4 d-none d-xxl-block">
        <img src="/assets/img/s-4.png" alt="" />
      </div>
      <div className="container">
        <form className="order-tracking__wrapper" onSubmit={handleSubmit}>
          <div className="order-tracking__header">
            <h2>Order Tracking</h2>
            <p>
              To track your order please enter your Order ID in the box below
              and press the &quot;Tracking Now&quot; button. This was given to
              you on your receipt &amp; in the confirmation email you should
              have received.
            </p>
          </div>
          <div className="order-tracking__body">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="order-tracking__item">
                  <label htmlFor="tracking-order-id">Order ID</label>
                  <input
                    id="tracking-order-id"
                    type="text"
                    placeholder="Found in your order confirmation email."
                    value={orderId}
                    onChange={(event) => setOrderId(event.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="order-tracking__item">
                  <label htmlFor="tracking-email">Billing Email</label>
                  <input
                    id="tracking-email"
                    type="email"
                    placeholder="Email you used during checkout."
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="row g-4 mt-3">
              <div className="col-lg-6">
                <button className="theme-btn w-100" type="submit">
                  Tracking Now
                </button>
              </div>
              <div className="col-lg-6">
                <button
                  className="theme-btn-border w-100"
                  type="button"
                  onClick={handleCancel}
                >
                  Cancel Now
                </button>
              </div>
            </div>
            {submitted && (
              <p className="mt-3" role="status">
                Order lookup is not connected to a live tracking service yet.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
