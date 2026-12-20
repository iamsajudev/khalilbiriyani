"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";
import { mapApiProduct, type CatalogProduct } from "@/components/shop/products";
import { SiteInformationResponse } from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

function formatPhoneDisplay(rawPhone?: string | null): string {
  if (!rawPhone) return "";
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone;
}

export default function AboutWhyChooseUs({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const [signatureDish, setSignatureDish] = useState<CatalogProduct>();
  const [error, setError] = useState("");

  const companyName = settings?.website_name || "Khalil Biryani House";
  const description =
    settings?.footer_description ||
    settings?.seo?.meta_description ||
    `${companyName} serves authentic, rich, and aromatic Bangladeshi biryani and traditional Mughlai dishes prepared with fresh ingredients and signature spices.`;

  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("products?per_page=1&include=variants")
      .then((payload) => {
        if (cancelled) return;
        const rows = unwrapData<unknown[]>(payload);
        if (Array.isArray(rows) && rows[0]) {
          setSignatureDish(mapApiProduct(rows[0]));
        }
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load a featured product.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="why-choose-us-section-3 section-padding">
      <div className="top-shape">
        <img src="/assets/img/home-3/overlay-2.png" alt="" />
      </div>
      <div className="text-shape">
        <img src="/assets/img/home-3/shape-4.png" alt="" />
      </div>
      <div className="frame-shape float-bob-y">
        <img src="/assets/img/home-3/bread-3.png" alt="" />
      </div>
      <div className="frame-shape-2 float-bob-y">
        <img src="/assets/img/home-3/bread-2.png" alt="" />
      </div>
      <div className="container">
        <div className="why-choose-us-wrapper-3">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5">
              <div className="burger-image">
                {signatureDish && (
                  <img src={signatureDish.image} alt={signatureDish.name} />
                )}
              </div>
            </div>
            <div className="col-lg-7">
              <div className="choose-us-content">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    About {companyName}
                  </span>
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    Authentic Bangladeshi flavors, made with tradition
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/home-1/sec-line.png" alt="" />
                  </div>
                </div>
                <p className="text">
                  {description} From fragrant biryani to traditional favorites,
                  the menu brings familiar flavors to your table.
                </p>
                {error && <p role="alert">{error}</p>}
                <div className="choose-button">
                  <Link href="/menu" className="theme-btn small-btn">
                    Explore our menu
                    <i className="fa-regular fa-arrow-up-right" />
                  </Link>
                  {phoneHref && (
                    <div className="content">
                      <span>Call about catering</span>
                      <h3>
                        <Link href={`tel:${phoneHref}`}>{phoneDisplay}</Link>
                      </h3>
                    </div>
                  )}
                </div>
                <ul className="list mt-4">
                  <li>
                    <i className="fa-solid fa-chevrons-right" />
                    Time-honored Bangladeshi recipes
                  </li>
                  <li>
                    <i className="fa-solid fa-chevrons-right" />
                    Catering for family and special events
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}