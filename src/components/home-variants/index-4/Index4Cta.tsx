"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function Index4Cta() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("Newsletter signup is not connected yet.");
  };
  return (
    <>
<section className="cta-section-4 section-padding fix pb-0 bg-white">
                        <div className="burger-shape float-bob-y">
                            <img src="/assets/img/home-3/picture-mutton-biryani.png" alt="" />
                        </div>
                        <div className="pizza-shape float-bob-y">
                            <img src="/assets/img/home-3/authentic-indian-biryani-served-traditional-clay.png" alt="" />
                        </div>
                        <div className="left-shape">
                            <img src="/assets/img/home-4/cta-1.png" alt="img" />
                        </div>
                        <div className="left-shape-2">
                            <img src="/assets/img/home-4/cta-2.png" alt="img" />
                        </div>
                        <div className="right-shape">
                            <img src="/assets/img/home-4/cta-3.png" alt="img" />
                        </div>
                        <div className="container">
                            <div className="row g-6">
                                <div className="cta-from-content">
                                    <div className="section-title text-center mb-0">
                                        <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Stay Connected</span>
                                        <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                         Get Menu Updates
                                        </h2>
                                        <div className="sec-line mt-3 mb-4">
                                            <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                        </div>
                                        <p>Sign up for menu updates, seasonal favorites, and catering news.</p>
                                    </div>
                                    <div className="content">
                                        <form onSubmit={handleSubmit}>
                                        <input type="email" placeholder="Enter your email" required value={email} onChange={(event) => setEmail(event.target.value)} />
                                            <button className="email-btn" type="submit">
                                                Sign Up
                                            </button>
                                            <span className="visually-hidden" role="status">{message}</span>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
