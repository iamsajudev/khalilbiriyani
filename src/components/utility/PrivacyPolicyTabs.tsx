"use client";

import { useState } from "react";
import Link from "next/link";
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

export default function PrivacyPolicyTabs({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const companyName = settings?.website_name || "Khalil Biryani House";
  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneHref = rawPhone.replace(/[^+\d]/g, "");
  const phoneDisplay = formatPhoneDisplay(rawPhone);
  const email = settings?.contact?.emails?.[0]?.email ?? "";
  const address = settings?.contact?.addresses?.[0]?.address ?? "";

  const tabs = [
    {
      id: "demo-data",
      label: "Demo data",
      title: "Prototype data notice",
      text: `This website currently uses bundled mock menu data. Cart and wishlist state live in the current browser session. Contact messages are held in memory only and are not emailed or sent to ${companyName}.`,
    },
    {
      id: "contact-form",
      label: "Contact form",
      title: "Contact form behavior",
      text: "Submitting the contact form only records a temporary demo submission in this page session. Do not enter sensitive personal information until a secure server-side contact service is connected.",
    },
    {
      id: "accounts",
      label: "Demo accounts",
      title: "Mock sign-in and sign-up",
      text: "The mock account store keeps a display name and email address in this browser to demonstrate a signed-in state. Passwords are not stored and credentials are not verified by a server.",
    },
    {
      id: "orders",
      label: "Orders & payments",
      title: "No payment processing",
      text: "This storefront does not place orders or collect payment details. Use the official ordering page for real orders and ask the restaurant about current order, refund, and catering policies.",
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="policy-section fix section-padding">
      <div className="container">
        <div className="policy-wrapper">
          <div
            className="policy-sidebar"
            role="tablist"
            aria-label="Prototype information"
          >
            {tabs.map((tab) => (
              <button
                className={`private-policy-tab-btn${activeTab === tab.id ? " active" : ""}`}
                id={`${tab.id}-button`}
                key={tab.id}
                type="button"
                role="tab"
                aria-controls={tab.id}
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="policy-content">
            {tabs.map((tab) => (
              <div
                className={`private-policy-tab-content${activeTab === tab.id ? " active" : ""}`}
                id={tab.id}
                role="tabpanel"
                aria-labelledby={`${tab.id}-button`}
                hidden={activeTab !== tab.id}
                key={tab.id}
              >
                <h2>{tab.title}</h2>
                <p>{tab.text}</p>
                <h3>Business contact</h3>
                <p>
                  For current business information, contact {companyName}:
                </p>
                {phoneHref && (
                  <p>
                    <Link href={`tel:${phoneHref}`}>{phoneDisplay}</Link>
                  </p>
                )}
                {email && (
                  <p>
                    <Link href={`mailto:${email}`}>{email}</Link>
                  </p>
                )}
                {address && <p>{address}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}