"use client";

import { useState, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "@/components/inner-pages/NiceSelect";

const countries: NiceSelectOption[] = [
  { label: "USA", value: "USA" },
  { label: "Aus", value: "Aus" },
  { label: "UK", value: "UK" },
];

const paymentMethods = [
  { id: "cCard", value: "Credit/Debit Cards", label: "Credit/Debit Cards" },
  { id: "paypal", value: "PayPal", label: "PayPal" },
  { id: "payoneer", value: "Payoneer", label: "Payoneer" },
  { id: "visa", value: "Visa", label: "Visa" },
  { id: "mastercard", value: "Mastercard", label: "Mastercard" },
  { id: "fastPay", value: "Fastpay", label: "Fastpay" },
];

export default function CheckoutForm() {
  const [selectedMethods, setSelectedMethods] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="checkout-section fix section-padding">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                <div className="col-md-5 col-lg-4 col-xl-3">
                  <div className="checkout-radio">
                    <p className="primary-text">Select any one</p>
                    <div className="checkout-radio-wrapper">
                      {paymentMethods.map(({ id, value, label }) => (
                        <div className="checkout-radio-single" key={id}>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id={id}
                            name="pay-method"
                            value={value}
                            checked={selectedMethods.includes(value)}
                            onChange={(event) => {
                              setSelectedMethods((current) =>
                                event.target.checked
                                  ? [...current, value]
                                  : current.filter((method) => method !== value),
                              );
                            }}
                          />
                          <label htmlFor={id}>{label}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-md-7 col-lg-8 col-xl-9">
                  <div className="checkout-single-wrapper">
                    <div className="checkout-single boxshado-single">
                      <h2>Billing address</h2>
                      <div className="checkout-single-form">
                        <div className="row g-4">
                          <div className="col-lg-6">
                            <div className="input-single">
                              <input
                                type="text"
                                name="user-first-name"
                                id="userFirstName"
                                required
                                placeholder="First Name"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="input-single">
                              <input
                                type="text"
                                name="user-last-name"
                                id="userLastName"
                                required
                                placeholder="Last Name"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="input-single">
                              <input
                                type="email"
                                name="user-check-email"
                                id="userCheckEmail"
                                required
                                placeholder="Your Email"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="input-single">
                              <div className="form">
                                <NiceSelect name="country" options={countries} />
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="input-single">
                              <textarea
                                name="user-address"
                                id="userAddress"
                                placeholder="Address"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="checkout-single checkout-single-bg">
                      <h3>Payment Methods</h3>
                      <div className="checkout-single-form">
                        <p className="payment">
                          {selectedMethods[0] ?? ""}
                        </p>
                        <div className="row g-3">
                          <div className="col-lg-12">
                            <div className="input-single">
                              <label htmlFor="userCardNumber">Card number</label>
                              <input
                                type="number"
                                name="user-card-number"
                                id="userCardNumber"
                                placeholder="0000 0000 0000 0000"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="input-single">
                              <label htmlFor="userCardDate">Expiry date</label>
                              <input
                                type="text"
                                id="userCardDate"
                                placeholder="DD/MM/YY"
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="input-single">
                              <label htmlFor="userCvc">Cvc / Cvv</label>
                              <input
                                type="text"
                                maxLength={3}
                                name="user-card-cvc"
                                id="userCvc"
                                required
                                placeholder="3 Digits"
                              />
                            </div>
                          </div>
                          <div className="col-lg-12">
                            <div className="input-single">
                              <label htmlFor="userCardName">Name on card</label>
                              <input
                                type="text"
                                name="user-card-name"
                                id="userCardName"
                                placeholder="Name"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="input-single input-check payment-save">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          name="save-for-next"
                          id="saveForNext"
                        />
                        <label htmlFor="saveForNext">Save for my next payment</label>
                      </div>
                      <div className="mt-4">
                        <button type="submit" className="theme-btn">
                          <span> Payment Now</span>
                        </button>
                      </div>
                    </div>
                    {submitted && (
                      <p role="status">
                        Checkout is not connected to a payment service; no payment was processed.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
