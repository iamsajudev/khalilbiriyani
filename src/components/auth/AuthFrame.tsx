import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthFrame({
  heading,
  description,
  image,
  children,
}: {
  heading: string;
  description: string;
  image: string;
  children: ReactNode;
}) {
  return (
    <div id="smooth-wrapper" className="bg-white mt-5 pt-5" style={{ overflow: "hidden" }}>
      <div id="smooth-content">
        <div className="sign-in-section">
          <div className="row">
            <div className="col-lg-6">
              <div className="sign-in-form">
                <Link href="/" className="logo">
                  <img src="/assets/img/logo/mainlogo.svg" className="w-[120px]" alt="KhalilBiriyani" />
                </Link>
                <Link href="/contact" className="back-in">
                  <i className="fa-solid fa-arrow-left" /> Back Now
                </Link>
                <h1>{heading}</h1>
                <p className="text">{description}</p>
                {children}
                <p className="copyright-text">
                  Copyright © <b>KhalilBiriyani</b> All rights reserved.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="sign-up-image">
                <img src={`/assets/img/${image}`} alt="img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
