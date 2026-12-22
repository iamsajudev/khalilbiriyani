"use client";

import React, { useMemo, useState } from "react";

type BookingFormProps = {
  submitted: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onReset?: () => void;
};

const CATERING_CATEGORIES = [
  "Appetizers",
  "Rice / Biryani",
  "Chicken",
  "Beef / Goat / Lamb",
  "Fish / Seafood",
  "Vegetables / Sides",
  "Bread / Salad",
  "Desserts / Drinks",
] as const;

const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Corporate",
  "Religious",
  "Community",
  "Family",
  "Other",
] as const;

const EXTRA_REQUIREMENTS = [
  "Buffet setup",
  "Serving staff",
  "Chafing dishes",
  "Plates / cutlery",
  "Vegetarian",
] as const;

type CateringRowState = {
  item: string;
  qty: string;
  price: string;
};

type StepConfig = {
  number: number;
  title: string;
  supportText: string;
};

const STEPS: StepConfig[] = [
  { number: 1, title: "Customer", supportText: "Contact info" },
  { number: 2, title: "Event", supportText: "Date & guests" },
  { number: 3, title: "Delivery", supportText: "Pickup / drop" },
  { number: 4, title: "Menu", supportText: "Trays & qty" },
  { number: 5, title: "Payment", supportText: "Totals & sign" },
];

export default function BookingForm({
  submitted,
  onSubmit,
  onReset,
}: BookingFormProps) {
  const [step, setStep] = useState<number>(1);
  const [stepError, setStepError] = useState<string>("");

  // Step 1: Customer Information
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [orderRef, setOrderRef] = useState("");

  // Step 2: Event Information
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventTypes, setEventTypes] = useState<Record<string, boolean>>({});
  const [guests, setGuests] = useState("");
  const [venue, setVenue] = useState("");

  // Step 3: Delivery & Pickup
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  // Step 4: Food & Menu Selection
  const [cateringRows, setCateringRows] = useState<Record<string, CateringRowState>>(
    () =>
      Object.fromEntries(
        CATERING_CATEGORIES.map((cat) => [cat, { item: "", qty: "", price: "" }]),
      ),
  );

  // Step 5: Additional Requirements & Payment
  const [extras, setExtras] = useState<Record<string, boolean>>({});
  const [allergies, setAllergies] = useState("");
  const [deliveryFee, setDeliveryFee] = useState("");
  const [taxAmount, setTaxAmount] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const [customerSignature, setCustomerSignature] = useState("");
  const [orderReceivedBy, setOrderReceivedBy] = useState("");

  const foodTotal = useMemo(() => {
    return Object.values(cateringRows).reduce((sum, row) => {
      const n = parseFloat(row.price);
      return sum + (Number.isFinite(n) ? n : 0);
    }, 0);
  }, [cateringRows]);

  const extrasNum = parseFloat(deliveryFee) || 0;
  const taxNum = parseFloat(taxAmount) || 0;
  const depositNum = parseFloat(depositAmount) || 0;
  const grandTotal = foodTotal + extrasNum + taxNum;
  const balanceDue = Math.max(0, grandTotal - depositNum);

  const progressPercent = submitted
    ? 100
    : Math.round(((step - 1) / (STEPS.length - 1)) * 100);

  const toggleMapKey = (
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    key: string,
  ) => {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateRow = (
    category: string,
    field: keyof CateringRowState,
    value: string,
  ) => {
    setCateringRows((prev) => ({
      ...prev,
      [category]: {
        ...(prev[category] ?? { item: "", qty: "", price: "" }),
        [field]: value,
      },
    }));
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    if (targetStep === 1) {
      if (!customerName.trim() || !phone.trim()) {
        setStepError("Please enter customer name and phone number.");
        return false;
      }
    }
    if (targetStep === 2) {
      if (!eventDate.trim()) {
        setStepError("Please select an event date.");
        return false;
      }
    }
    setStepError("");
    return true;
  };

  const goNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((prev) => Math.min(STEPS.length, prev + 1));
  };

  const goPrev = () => {
    setStepError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleResetAll = () => {
    setStep(1);
    setStepError("");
    setCustomerName("");
    setPhone("");
    setEmail("");
    setOrderRef("");
    setEventName("");
    setEventDate("");
    setEventTime("");
    setEventTypes({});
    setGuests("");
    setVenue("");
    setFulfillment("delivery");
    setDeliveryAddress("");
    setDeliveryTime("");
    setCateringRows(
      Object.fromEntries(
        CATERING_CATEGORIES.map((cat) => [cat, { item: "", qty: "", price: "" }]),
      ),
    );
    setExtras({});
    setAllergies("");
    setDeliveryFee("");
    setTaxAmount("");
    setDepositAmount("");
    setCustomerSignature("");
    setOrderReceivedBy("");
    onReset?.();
  };

  const selectedEventTypes = EVENT_TYPES.filter((t) => eventTypes[t]);
  const selectedExtras = EXTRA_REQUIREMENTS.filter((e) => extras[e]);
  const currentStepMeta = STEPS[step - 1] ?? STEPS[0];

  return (
    <div className="kbh-booking-right">
      <style jsx>{`
        .kbh-booking-right {
          flex: 1 1 62%;
          min-width: 0;
          padding: 34px 38px;
          background: #ffffff;
          color: #111827;
          box-sizing: border-box;
        }

        .kbh-sheet-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding-bottom: 16px;
          margin-bottom: 20px;
          border-bottom: 1px solid #eadbc8;
        }

        .kbh-banner-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .kbh-sheet-logo {
          width: 64px;
          height: 50px;
          object-fit: contain;
          border-radius: 12px;
          padding: 4px;
          flex-shrink: 0;
        }

        .kbh-eyebrow {
          display: block;
          color: #e64103;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .kbh-sheet-title {
          margin: 2px 0 0;
          font-size: 24px;
          font-weight: 900;
          color: #4a0b12;
          letter-spacing: 0.01em;
        }

        .kbh-sheet-sub {
          margin: 2px 0 0;
          font-size: 13px;
          color: #6b7280;
        }

        .kbh-progress-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 999px;
          background: #fcf4ea;
          border: 1px solid #e7d5c0;
          color: #4a0b12;
          font-size: 12.5px;
          font-weight: 800;
          white-space: nowrap;
        }

        .kbh-progress-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #e64103;
        }

        /* Horizontal Circle-Node Stepper */
        .kbh-stepper-wrap {
          margin-bottom: 24px;
          padding: 18px 14px 14px;
          border-radius: 18px;
          background: linear-gradient(180deg, #fdf9f4 0%, #faf3ea 100%);
          border: 1px solid #eadbc8;
          overflow-x: auto;
        }

        .kbh-stepper {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          min-width: 520px;
        }

        .kbh-step-item {
          position: relative;
          flex: 1 1 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          background: transparent;
          border: none;
          padding: 0 6px;
          cursor: pointer;
          outline: none;
        }

        /* Connecting line between circles */
        .kbh-step-item:not(:last-child)::after {
          content: "";
          position: absolute;
          top: 20px;
          left: calc(50% + 26px);
          right: calc(-50% + 26px);
          height: 2.5px;
          background: #ded3c6;
          transition: background-color 0.28s ease;
          z-index: 0;
        }

        .kbh-step-item.is-done:not(:last-child)::after {
          background: linear-gradient(90deg, #4a0b12 0%, #e64103 100%);
        }

        .kbh-step-circle {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 800;
          background: #ffffff;
          color: #6b7280;
          border: 2px solid #d5c7b8;
          transition: all 0.22s ease;
          margin-bottom: 9px;
        }

        .kbh-step-item:hover .kbh-step-circle {
          border-color: #4a0b12;
          color: #4a0b12;
        }

        .kbh-step-item.is-active .kbh-step-circle {
          background: #fff3eb;
          border-color: #e64103;
          color: #e64103;
          box-shadow: 0 0 0 4px rgba(230, 65, 3, 0.14);
        }

        .kbh-step-item.is-done .kbh-step-circle {
          background: linear-gradient(135deg, #4a0b12 0%, #e64103 100%);
          border-color: transparent;
          color: #ffffff;
          box-shadow: 0 6px 14px rgba(74, 11, 18, 0.22);
        }

        .kbh-step-title {
          font-size: 13px;
          font-weight: 700;
          color: #374151;
          line-height: 1.25;
        }

        .kbh-step-item.is-active .kbh-step-title {
          color: #e64103;
          font-weight: 800;
        }

        .kbh-step-item.is-done .kbh-step-title {
          color: #4a0b12;
        }

        .kbh-step-sub {
          font-size: 11px;
          color: #6b7280;
          margin-top: 2px;
          line-height: 1.2;
        }

        .kbh-panel {
          border: 1px solid #eadbc8;
          border-radius: 18px;
          background: #fffdfb;
          padding: 22px;
          margin-bottom: 18px;
          box-shadow: 0 6px 18px rgba(74, 11, 18, 0.04);
        }

        .kbh-sec-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f5ece1;
          border-left: 4px solid #4a0b12;
          color: #4a0b12;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 9px 14px;
          border-radius: 0 10px 10px 0;
          margin: 0 0 16px;
        }

        .kbh-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 16px;
        }

        .kbh-form-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 16px;
        }

        .kbh-field-label {
          display: block;
          font-size: 12.5px;
          font-weight: 700;
          color: #374151;
          margin-bottom: 6px;
        }

        .kbh-input {
          width: 100%;
          padding: 11px 14px;
          font-size: 14px;
          color: #111827;
          background-color: #ffffff;
          border: 1px solid #d6c9ba;
          border-radius: 12px;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .kbh-input:focus {
          border-color: #e64103;
          box-shadow: 0 0 0 3px rgba(230, 65, 3, 0.14);
        }

        .kbh-check-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 14px;
          margin: 8px 0 16px;
        }

        .kbh-check-label {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          cursor: pointer;
          padding: 7px 12px;
          border-radius: 10px;
          background: #ffffff;
          border: 1px solid #e5d8c8;
          transition: border-color 0.16s ease, background-color 0.16s ease;
        }

        .kbh-check-label:has(input:checked) {
          border-color: #e64103;
          background: #fff4eb;
          color: #4a0b12;
        }

        .kbh-table-wrap {
          overflow-x: auto;
          border: 1px solid #e5d8c8;
          border-radius: 12px;
        }

        .kbh-cat-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 540px;
          font-size: 13px;
        }

        .kbh-cat-table th {
          background: #4a0b12;
          color: #ffffff;
          font-weight: 700;
          text-align: left;
          padding: 10px 12px;
        }

        .kbh-cat-table td {
          border-top: 1px solid #ece2d6;
          padding: 7px 9px;
          background: #ffffff;
        }

        .kbh-cat-table tr:nth-child(even) td {
          background: #fcf9f4;
        }

        .kbh-cell-input {
          width: 100%;
          border: 1px solid #d6c9ba;
          border-radius: 8px;
          padding: 7px 9px;
          font-size: 13px;
          background: #ffffff;
          box-sizing: border-box;
          color: #111827;
        }

        .kbh-pricing-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 10px;
          margin-top: 12px;
        }

        .kbh-price-box {
          border: 1px solid #e5d8c8;
          border-radius: 12px;
          padding: 11px;
          background: #ffffff;
        }

        .kbh-price-box strong {
          display: block;
          font-size: 15px;
          color: #4a0b12;
          margin-top: 6px;
        }

        .kbh-error {
          margin-bottom: 14px;
          padding: 10px 14px;
          border-radius: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          font-size: 13px;
          font-weight: 600;
        }

        .kbh-nav-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .kbh-btn-secondary {
          padding: 11px 22px;
          border-radius: 999px;
          border: 1px solid #d6c9ba;
          background: #ffffff;
          color: #374151;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.18s ease, border-color 0.18s ease;
        }

        .kbh-btn-secondary:hover:not(:disabled) {
          background: #fcf4ea;
          border-color: #4a0b12;
          color: #4a0b12;
        }

        .kbh-btn-secondary:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .kbh-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 30px;
          border-radius: 999px;
          border: none;
          background: linear-gradient(135deg, #e64103 0%, #c93802 100%);
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(230, 65, 3, 0.25);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .kbh-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 22px rgba(230, 65, 3, 0.34);
        }

        .kbh-success-box {
          background-color: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #15803d;
          border-radius: 18px;
          padding: 36px 24px;
          text-align: center;
        }

        .kbh-summary-meta {
          margin-top: 14px;
          font-size: 13px;
          color: #374151;
        }

        @media (max-width: 991px) {
          .kbh-booking-right {
            width: 100%;
            padding: 26px 18px;
          }
          .kbh-sheet-banner {
            flex-direction: column;
            align-items: flex-start;
          }
          .kbh-pricing-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .kbh-form-grid,
          .kbh-form-grid-3 {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>

      <div className="kbh-sheet-banner">
        <div className="kbh-banner-left">
          <img
            src="/logo-main-png.png"
            alt="Khalil Biryani Jamaica"
            className="kbh-sheet-logo"
          />
          <div>
            <h2 className="kbh-sheet-title">CATERING ORDER FORM</h2>
            <p className="kbh-sheet-sub">
              {currentStepMeta.title} — Step {step} of {STEPS.length}
            </p>
          </div>
        </div>

        <div className="kbh-progress-pill" aria-live="polite">
          <span className="kbh-progress-dot" />
          {progressPercent}% Complete
        </div>
      </div>

      {submitted ? (
        <div className="kbh-success-box">
          <i
            className="fa-regular fa-circle-check"
            style={{ fontSize: "44px", marginBottom: "12px", color: "#22c55e" }}
          />
          <h3 style={{ fontSize: "21px", fontWeight: 800, margin: "0 0 8px" }}>
            Catering Order Received!
          </h3>
          <p style={{ margin: 0 }}>
            Thank you{customerName ? `, ${customerName}` : ""}. Estimated Total:{" "}
            <strong>${grandTotal.toFixed(2)}</strong>
          </p>
          <div className="kbh-summary-meta">
            {selectedEventTypes.length > 0 && (
              <div>Event types: {selectedEventTypes.join(", ")}</div>
            )}
            {selectedExtras.length > 0 && (
              <div>Extras: {selectedExtras.join(", ")}</div>
            )}
          </div>
          <button
            type="button"
            onClick={handleResetAll}
            className="kbh-btn-primary"
            style={{ marginTop: "18px" }}
          >
            Start New Catering Order
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <div className="kbh-stepper-wrap">
            <div className="kbh-stepper" role="tablist" aria-label="Catering order steps">
              {STEPS.map((s) => {
                const isActive = step === s.number;
                const isDone = step > s.number;
                return (
                  <button
                    key={s.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`kbh-step-item${isActive ? " is-active" : ""}${
                      isDone ? " is-done" : ""
                    }`}
                    onClick={() => {
                      if (s.number <= step || validateCurrentStep(step)) {
                        setStep(s.number);
                      }
                    }}
                  >
                    <span className="kbh-step-circle">
                      {isDone ? (
                        <i className="fa-solid fa-check" />
                      ) : (
                        String(s.number).padStart(2, "0")
                      )}
                    </span>
                    <span className="kbh-step-title">{s.title}</span>
                    <span className="kbh-step-sub">{s.supportText}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {stepError && <div className="kbh-error">{stepError}</div>}

          {/* Hidden inputs keep full payload accessible on native form submit */}
          <input type="hidden" name="customerName" value={customerName} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="email" value={email} />
          <input type="hidden" name="orderRef" value={orderRef} />
          <input type="hidden" name="eventName" value={eventName} />
          <input type="hidden" name="eventDate" value={eventDate} />
          <input type="hidden" name="eventTime" value={eventTime} />
          <input type="hidden" name="guests" value={guests} />
          <input type="hidden" name="venue" value={venue} />
          <input type="hidden" name="fulfillment" value={fulfillment} />
          <input type="hidden" name="deliveryAddress" value={deliveryAddress} />
          <input type="hidden" name="deliveryTime" value={deliveryTime} />
          <input type="hidden" name="foodTotal" value={foodTotal.toFixed(2)} />
          <input type="hidden" name="grandTotal" value={grandTotal.toFixed(2)} />
          <input type="hidden" name="balanceDue" value={balanceDue.toFixed(2)} />

          {step === 1 && (
            <div className="kbh-panel">
              <div className="kbh-sec-bar">Customer Information</div>
              <div className="kbh-form-grid">
                <div>
                  <label htmlFor="c-name" className="kbh-field-label">
                    Customer name *
                  </label>
                  <input
                    id="c-name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="kbh-field-label">
                    Phone number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(xxx) xxx-xxxx"
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="kbh-field-label">
                    Email address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="c-ref" className="kbh-field-label">
                    Order date / reference
                  </label>
                  <input
                    id="c-ref"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    placeholder="YYYY-MM-DD / #REF"
                    className="kbh-input"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="kbh-panel">
              <div className="kbh-sec-bar">Event Information</div>
              <div className="kbh-form-grid-3">
                <div>
                  <label htmlFor="e-name" className="kbh-field-label">
                    Name of event
                  </label>
                  <input
                    id="e-name"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="e-date" className="kbh-field-label">
                    Event date *
                  </label>
                  <input
                    id="e-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="e-time" className="kbh-field-label">
                    Event time
                  </label>
                  <input
                    id="e-time"
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="kbh-input"
                  />
                </div>
              </div>

              <span className="kbh-field-label">Event type:</span>
              <div className="kbh-check-row">
                {EVENT_TYPES.map((type) => (
                  <label key={type} className="kbh-check-label">
                    <input
                      type="checkbox"
                      checked={Boolean(eventTypes[type])}
                      onChange={() => toggleMapKey(setEventTypes, type)}
                    />
                    {type}
                  </label>
                ))}
              </div>

              <div className="kbh-form-grid" style={{ marginBottom: 0 }}>
                <div>
                  <label htmlFor="e-guests" className="kbh-field-label">
                    Number of guests
                  </label>
                  <input
                    id="e-guests"
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="e-venue" className="kbh-field-label">
                    Event venue / location
                  </label>
                  <input
                    id="e-venue"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="kbh-input"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="kbh-panel">
              <div className="kbh-sec-bar">Delivery &amp; Pickup</div>
              <div className="kbh-check-row">
                <label className="kbh-check-label">
                  <input
                    type="radio"
                    name="fulfillmentRadio"
                    checked={fulfillment === "delivery"}
                    onChange={() => setFulfillment("delivery")}
                  />
                  Restaurant delivery
                </label>
                <label className="kbh-check-label">
                  <input
                    type="radio"
                    name="fulfillmentRadio"
                    checked={fulfillment === "pickup"}
                    onChange={() => setFulfillment("pickup")}
                  />
                  Customer pickup at restaurant
                </label>
              </div>
              <div className="kbh-form-grid" style={{ marginBottom: 0 }}>
                <div>
                  <label htmlFor="d-address" className="kbh-field-label">
                    Delivery address (street, city, state, ZIP)
                  </label>
                  <input
                    id="d-address"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="d-time" className="kbh-field-label">
                    Delivery / pickup time
                  </label>
                  <input
                    id="d-time"
                    type="time"
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="kbh-input"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="kbh-panel">
              <div className="kbh-sec-bar">
                <span>Food &amp; Menu Selection</span>
                <span>Food Total: ${foodTotal.toFixed(2)}</span>
              </div>
              <div className="kbh-table-wrap">
                <table className="kbh-cat-table">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>Food category</th>
                      <th>Menu item / special preference</th>
                      <th style={{ width: "12%" }}>Qty.</th>
                      <th style={{ width: "16%" }}>Price ($)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CATERING_CATEGORIES.map((category) => {
                      const row = cateringRows[category] ?? {
                        item: "",
                        qty: "",
                        price: "",
                      };
                      return (
                        <tr key={category}>
                          <td style={{ fontWeight: 700 }}>{category}</td>
                          <td>
                            <input
                              type="text"
                              className="kbh-cell-input"
                              value={row.item}
                              placeholder="Tray size / dish notes"
                              onChange={(e) =>
                                updateRow(category, "item", e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              min="0"
                              className="kbh-cell-input"
                              value={row.qty}
                              onChange={(e) =>
                                updateRow(category, "qty", e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              className="kbh-cell-input"
                              value={row.price}
                              onChange={(e) =>
                                updateRow(category, "price", e.target.value)
                              }
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="kbh-panel">
              <div className="kbh-sec-bar">Additional Requirements</div>
              <div className="kbh-check-row">
                {EXTRA_REQUIREMENTS.map((label) => (
                  <label key={label} className="kbh-check-label">
                    <input
                      type="checkbox"
                      checked={Boolean(extras[label])}
                      onChange={() => toggleMapKey(setExtras, label)}
                    />
                    {label}
                  </label>
                ))}
              </div>

              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="allergies" className="kbh-field-label">
                  Food allergies / special instructions
                </label>
                <input
                  id="allergies"
                  name="allergies"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  className="kbh-input"
                />
              </div>

              <div className="kbh-sec-bar">Pricing &amp; Payment</div>
              <div className="kbh-pricing-grid">
                <div className="kbh-price-box">
                  <span className="kbh-field-label" style={{ margin: 0 }}>
                    Food total ($)
                  </span>
                  <strong>${foodTotal.toFixed(2)}</strong>
                </div>
                <div className="kbh-price-box">
                  <label htmlFor="p-extras" className="kbh-field-label">
                    Delivery / extras ($)
                  </label>
                  <input
                    id="p-extras"
                    type="number"
                    min="0"
                    step="0.01"
                    className="kbh-cell-input"
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(e.target.value)}
                  />
                </div>
                <div className="kbh-price-box">
                  <label htmlFor="p-tax" className="kbh-field-label">
                    Tax ($)
                  </label>
                  <input
                    id="p-tax"
                    type="number"
                    min="0"
                    step="0.01"
                    className="kbh-cell-input"
                    value={taxAmount}
                    onChange={(e) => setTaxAmount(e.target.value)}
                  />
                </div>
                <div className="kbh-price-box">
                  <span className="kbh-field-label" style={{ margin: 0 }}>
                    Total ($)
                  </span>
                  <strong>${grandTotal.toFixed(2)}</strong>
                </div>
                <div className="kbh-price-box">
                  <label htmlFor="p-deposit" className="kbh-field-label">
                    Deposit ($)
                  </label>
                  <input
                    id="p-deposit"
                    type="number"
                    min="0"
                    step="0.01"
                    className="kbh-cell-input"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="kbh-form-grid-3" style={{ marginTop: "14px", marginBottom: 0 }}>
                <div className="kbh-price-box">
                  <span className="kbh-field-label" style={{ margin: 0 }}>
                    Balance due ($)
                  </span>
                  <strong>${balanceDue.toFixed(2)}</strong>
                </div>
                <div>
                  <label htmlFor="sig-customer" className="kbh-field-label">
                    Customer signature
                  </label>
                  <input
                    id="sig-customer"
                    name="customerSignature"
                    value={customerSignature}
                    onChange={(e) => setCustomerSignature(e.target.value)}
                    placeholder="Type full name to sign"
                    className="kbh-input"
                  />
                </div>
                <div>
                  <label htmlFor="sig-staff" className="kbh-field-label">
                    Order received by
                  </label>
                  <input
                    id="sig-staff"
                    name="orderReceivedBy"
                    value={orderReceivedBy}
                    onChange={(e) => setOrderReceivedBy(e.target.value)}
                    className="kbh-input"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="kbh-nav-row">
            <button
              type="button"
              onClick={goPrev}
              disabled={step === 1}
              className="kbh-btn-secondary"
            >
              Previous
            </button>

            {step < STEPS.length ? (
              <button type="button" onClick={goNext} className="kbh-btn-primary">
                Next Step
              </button>
            ) : (
              <button type="submit" className="kbh-btn-primary">
                Submit Catering Order
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}