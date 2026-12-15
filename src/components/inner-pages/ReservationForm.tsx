"use client";

import { useState, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "./NiceSelect";

const guests: NiceSelectOption[] = [1, 2, 3, 4].map((number) => ({
  label: `${number.toString().padStart(2, "0")} People`,
  value: number.toString(),
}));

const times: NiceSelectOption[] = [1, 2, 3, 4].map((number) => ({
  label: "Select Time",
  value: number.toString(),
}));

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-lg-6 col-md-6">
            <div className="form-clt">
              <input type="text" name="name" placeholder="Full name *" required />
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="form-clt">
              <input type="email" name="email" placeholder="Your email" required />
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="form-clt">
              <div className="form">
                <NiceSelect name="people" options={guests} />
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="form-clt">
              <input type="date" name="date" className="form-control" required />
            </div>
          </div>
          <div className="col-lg-12">
            <div className="form-clt">
              <div className="form">
                <NiceSelect name="time" options={times} />
              </div>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="form-clt">
              <button type="submit" className="theme-btn small-btn">
                Reserve Table <i className="fa-light fa-arrow-up-right" />
              </button>
            </div>
          </div>
        </div>
      </form>
      {submitted && (
        <p role="status">Online reservations are not connected yet.</p>
      )}
    </>
  );
}
