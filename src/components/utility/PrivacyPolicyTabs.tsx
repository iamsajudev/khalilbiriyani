"use client";

import { useState } from "react";
import mockData from "@/data/mock-data.json";
import Link from "next/link";

const tabs = [
  {
    id: "demo-data",
    label: "Demo data",
    title: "Prototype data notice",
    text: "This website currently uses bundled mock menu data. Cart and wishlist state live in the current browser session. Contact messages are held in memory only and are not emailed or sent to Khalil Biryani House.",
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

export default function PrivacyPolicyTabs() {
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
                {tab.id === "demo-data" && <p>{mockData.dataNotice}</p>}
                <h3>Business contact</h3>
                <p>
                  For current business information, contact {mockData.company.name}:
                </p>
                <p>
                  <Link href={`tel:${mockData.company.phone}`}>
                    {mockData.company.phoneDisplay}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
