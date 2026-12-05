"use client";

import { useState } from "react";

const tabs = [
  { id: "private-policy-tab1", label: "Eligibility" },
  { id: "private-policy-tab2", label: "Refund Process" },
  { id: "private-policy-tab3", label: "Return Timeline" },
  { id: "private-policy-tab4", label: "Non-Refundable Items" },
  { id: "private-policy-tab5", label: "Payment Refunds" },
];

const policyCopy =
  "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.";

export default function PrivacyPolicyTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="policy-section fix section-padding">
      <div className="container">
        <div className="policy-wrapper">
          <div className="policy-sidebar" role="tablist" aria-label="Policy sections">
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
            <div
              className={`private-policy-tab-content${activeTab === tabs[0].id ? " active" : ""}`}
              id={tabs[0].id}
              role="tabpanel"
              aria-labelledby={`${tabs[0].id}-button`}
              hidden={activeTab !== tabs[0].id}
            >
              <h2>Purpose of This Policy</h2>
              <p>{policyCopy} </p>
              <h3>Your Agreement to Our Terms</h3>
              <p>{policyCopy}</p>
              <h4>Scope of the Privacy Policy</h4>
              <p>{policyCopy}</p>
              <h5>Changes to This Policy</h5>
              <p>{policyCopy} </p>
              <h6>Contact Information</h6>
              <p>
                If you have any questions about this Privacy Policy, how your
                data is handled, or if you want to exercise your privacy rights,
                please contact us at:
              </p>
              <ul>
                <li>Email : support@demo.com</li>
                <li>Address : 1901 Demo Street, USA</li>
                <li>Phone : +880 123456789</li>
              </ul>
            </div>
            <div
              className={`private-policy-tab-content${activeTab === tabs[1].id ? " active" : ""}`}
              id={tabs[1].id}
              role="tabpanel"
              aria-labelledby={`${tabs[1].id}-button`}
              hidden={activeTab !== tabs[1].id}
            >
              <h2>Refund Process</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem
                ipsum dolor sit amet consectetur adipisicing elit...
              </p>
            </div>
            <div
              className={`private-policy-tab-content${activeTab === tabs[2].id ? " active" : ""}`}
              id={tabs[2].id}
              role="tabpanel"
              aria-labelledby={`${tabs[2].id}-button`}
              hidden={activeTab !== tabs[2].id}
            >
              <h2>Return Timeline</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit...
              </p>
            </div>
            <div
              className={`private-policy-tab-content${activeTab === tabs[3].id ? " active" : ""}`}
              id={tabs[3].id}
              role="tabpanel"
              aria-labelledby={`${tabs[3].id}-button`}
              hidden={activeTab !== tabs[3].id}
            >
              <h2>Non Refundable Items</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit...
              </p>
            </div>
            <div
              className={`private-policy-tab-content${activeTab === tabs[4].id ? " active" : ""}`}
              id={tabs[4].id}
              role="tabpanel"
              aria-labelledby={`${tabs[4].id}-button`}
              hidden={activeTab !== tabs[4].id}
            >
              <h2>Payment Refunds</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
