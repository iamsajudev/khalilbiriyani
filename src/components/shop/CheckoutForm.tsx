"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { apiRequest, ApiError, unwrapData } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { formatPrice } from "./products";
import { useShop } from "./ShopProvider";

type ShippingArea = {
  key: string;
  id?: string;
  city: string;
  name: string;
  regionCode: string;
  area: string;
  postalPrefix: string;
};

type ShippingMethod = {
  id: string;
  name: string;
};

type CheckoutPlacePayload = {
  idempotency_key: string;
  payment_method: "cod";
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  recipient_name: string;
  line1: string;
  city: string;
  country_code: "BD";
  shipping_area_id?: number | string;
  region?: string;
  region_code: string;
  area?: string;
  shipping_method_id?: number | string;
  postal_code: string;
  notes: string;
  coupon_code?: string;
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function responseRows(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  const unwrapped = unwrapData<unknown>(value);
  if (Array.isArray(unwrapped)) return unwrapped;
  const data = object(unwrapped);
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.items)) return data.items;
  if (Array.isArray(data.areas)) return data.areas;
  if (Array.isArray(data.cities)) return data.cities;
  return [];
}

function shippingAreasFrom(payload: unknown): ShippingArea[] {
  const toArea = (
    value: unknown,
    parentCity = "",
  ): ShippingArea | undefined => {
    const row = object(value);
    const cityValue = row.city ?? row.city_name ?? row.region ?? row.region_name;
    const city =
      typeof cityValue === "string"
        ? cityValue
        : String(object(cityValue).name ?? parentCity);
    const regionCode = String(row.region_code ?? row.region ?? "");
    const idValue = row.id ?? row.shipping_area_id;
    const id = idValue === undefined ? undefined : String(idValue);
    const area = String(row.area_name ?? row.area ?? row.thana ?? "");
    const name = area || String(row.name ?? regionCode);
    const key = id ?? regionCode ?? name;
    if (!key || !city || !name) return undefined;
    return {
      key,
      id,
      city: city || parentCity,
      name,
      regionCode,
      area,
      postalPrefix: String(row.postal_prefix ?? ""),
    };
  };

  return responseRows(payload).flatMap((value) => {
    const row = object(value);
    const city = String(row.city ?? row.city_name ?? row.name ?? "");
    const children = Array.isArray(row.areas)
      ? row.areas
      : Array.isArray(row.thanas)
        ? row.thanas
        : [];
    if (children.length) {
      return children.flatMap((child) => {
        const area = toArea(child, city);
        return area ? [area] : [];
      });
    }
    const area = toArea(value);
    return area ? [area] : [];
  });
}

function shippingMethodsFrom(payload: unknown): {
  required: boolean;
  methods: ShippingMethod[];
  defaultId: string;
} {
  const data = object(unwrapData<unknown>(payload));
  const methods = Array.isArray(data.methods)
    ? data.methods.flatMap((value) => {
        const row = object(value);
        const id = String(row.id ?? "");
        const name = String(row.name ?? row.title ?? "");
        return id && name ? [{ id, name }] : [];
      })
    : [];
  return {
    required: data.shipping_method_required === true,
    methods,
    defaultId: String(
      object(data.default_shipping).id ??
        data.default_shipping ??
        "",
    ),
  };
}

function amountFrom(payload: unknown, fields: string[]): number | null {
  const data = object(unwrapData<unknown>(payload));
  const sources = [
    data,
    object(data.quote),
    object(data.totals),
    object(data.shipping),
    object(data.data),
    ...(Array.isArray(data.options) ? data.options.map(object) : []),
    ...(Array.isArray(data.shipping_options)
      ? data.shipping_options.map(object)
      : []),
  ];
  for (const source of sources) {
    for (const field of fields) {
      const value = source[field];
      if (typeof value === "number" && Number.isFinite(value)) {
        return field.endsWith("_minor") ? value / 100 : value;
      }
      if (typeof value === "string" && value.trim()) {
        const parsed = Number(value);
        if (Number.isFinite(parsed)) {
          return field.endsWith("_minor") ? parsed / 100 : parsed;
        }
      }
    }
  }
  return null;
}

export default function CheckoutForm() {
  const {
    cartItems,
    cartSubtotal,
    cartLoading,
    couponCode,
    clearCart,
  } = useShop();
  const router = useRouter();
  const signIn = useAuthStore((state) => state.signIn);
  const signUp = useAuthStore((state) => state.signUp);
  const user = useAuthStore((state) => state.user);
  const idempotencyKey = useRef("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [deliveryAreas, setDeliveryAreas] = useState<ShippingArea[]>([]);
  const [areasLoading, setAreasLoading] = useState(true);
  const [areasError, setAreasError] = useState("");
  const [city, setCity] = useState("");
  const [areaId, setAreaId] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [shippingMethods, setShippingMethods] = useState<ShippingMethod[]>([]);
  const [shippingMethodRequired, setShippingMethodRequired] = useState(false);
  const [shippingMethodId, setShippingMethodId] = useState("");
  const [couponInput, setCouponInput] = useState(couponCode);
  const [appliedCoupon, setAppliedCoupon] = useState(couponCode);
  const [shippingFee, setShippingFee] = useState<number | null>(null);
  const [quotedSubtotal, setQuotedSubtotal] = useState<number | null>(null);
  const [quotedTotal, setQuotedTotal] = useState<number | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const quoteRequest = useRef(0);
  const cities = Array.from(new Set(deliveryAreas.map((area) => area.city)));
  const cityAreas = deliveryAreas.filter((area) => area.city === city);
  const selectedArea = deliveryAreas.find((area) => area.key === areaId);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([
      apiRequest<unknown>("shipping/areas?country_code=BD"),
      apiRequest<unknown>("shipping/methods?country_code=BD"),
    ])
      .then(([areasPayload, methodsPayload]) => {
        if (cancelled) return;
        const areas = shippingAreasFrom(areasPayload);
        const methods = shippingMethodsFrom(methodsPayload);
        setDeliveryAreas(areas);
        setShippingMethods(methods.methods);
        setShippingMethodRequired(methods.required);
        setShippingMethodId(methods.defaultId || methods.methods[0]?.id || "");
        if (!areas.length) {
          setAreasError("No delivery areas are currently configured.");
        } else if (methods.required && !methods.methods.length) {
          setAreasError("No shipping methods are currently available.");
        }
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setAreasError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load delivery areas.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setAreasLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const requestId = ++quoteRequest.current;
    if (!areaId || !selectedArea) return;
    if (shippingMethodRequired && !shippingMethodId) return;

    const location = {
      country_code: "BD",
      city,
      region: selectedArea.regionCode || undefined,
      region_code: selectedArea.regionCode,
      ...(selectedArea.area ? { area: selectedArea.area } : {}),
      postal_prefix: selectedArea.postalPrefix || undefined,
      postal_code: postalCode,
      ...(selectedArea.id
        ? {
            shipping_area_id: /^\d+$/.test(selectedArea.id)
              ? Number(selectedArea.id)
              : selectedArea.id,
          }
        : {}),
      ...(shippingMethodId
        ? {
            shipping_method_id: /^\d+$/.test(shippingMethodId)
              ? Number(shippingMethodId)
              : shippingMethodId,
          }
        : {}),
      ...(appliedCoupon ? { coupon_code: appliedCoupon } : {}),
    };
    const body = JSON.stringify(location);

    void (async () => {
      try {
        const optionsPayload = await apiRequest<unknown>("shipping/options", {
          method: "POST",
          body,
        });
        const quotePayload = await apiRequest<unknown>("checkout/quote", {
          method: "POST",
          body,
        });
        if (requestId !== quoteRequest.current) return;

        const nextShippingFee =
          amountFrom(quotePayload, [
            "shipping_fee_minor",
            "delivery_fee_minor",
            "shipping_total_minor",
            "shipping_minor",
            "shipping_cost_minor",
            "shipping_charge_minor",
            "delivery_charge_minor",
            "shipping_amount_minor",
            "amount_minor",
            "shipping_fee",
            "delivery_fee",
            "shipping_total",
            "shipping_cost",
            "shipping_charge",
            "delivery_charge",
            "shipping_amount",
            "amount",
          ]) ??
          amountFrom(optionsPayload, [
            "shipping_fee_minor",
            "delivery_fee_minor",
            "shipping_total_minor",
            "shipping_minor",
            "shipping_cost_minor",
            "shipping_charge_minor",
            "delivery_charge_minor",
            "shipping_amount_minor",
            "amount_minor",
            "shipping_fee",
            "delivery_fee",
            "shipping_total",
            "shipping_cost",
            "shipping_charge",
            "delivery_charge",
            "shipping_amount",
            "amount",
          ]);
        const nextTotal = amountFrom(quotePayload, [
          "total_minor",
          "grand_total_minor",
          "total_payable_minor",
          "total",
          "grand_total",
          "total_payable",
        ]);
        if (nextShippingFee === null || nextTotal === null) {
          throw new Error("The server did not return a complete delivery quote.");
        }
        setShippingFee(nextShippingFee);
        setQuotedSubtotal(
          amountFrom(quotePayload, ["subtotal_minor", "subtotal"]),
        );
        setQuotedTotal(nextTotal);
      } catch (apiError) {
        if (requestId === quoteRequest.current) {
          setQuoteError(
            apiError instanceof Error
              ? apiError.message
              : "Could not calculate delivery charges.",
          );
        }
      } finally {
        if (requestId === quoteRequest.current) setQuoteLoading(false);
      }
    })();

    return () => {
      if (requestId === quoteRequest.current) quoteRequest.current += 1;
    };
  }, [
    areaId,
    selectedArea,
    city,
    postalCode,
    shippingMethodId,
    shippingMethodRequired,
    appliedCoupon,
  ]);

  const handleApplyCoupon = () => {
    const normalizedCoupon = couponInput.trim();
    setQuoteError("");
    if (!areaId) {
      setQuoteError("Select your delivery area before applying a coupon.");
      return;
    }
    setQuoteLoading(true);
    setShippingFee(null);
    setQuotedSubtotal(null);
    setQuotedTotal(null);
    setAppliedCoupon(normalizedCoupon);
  };

  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedArea || shippingFee === null || quotedTotal === null) {
      setError("Select a delivery area and wait for the shipping total.");
      return;
    }
    setSubmitting(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    try {
      if (!idempotencyKey.current) {
        idempotencyKey.current =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      }
      const customerName = String(formData.get("name") ?? "").trim();
      const customerEmail = String(formData.get("email") ?? "").trim().toLowerCase();
      const customerPhone = String(formData.get("phone") ?? "").trim();
      const checkoutPayload: CheckoutPlacePayload = {
        idempotency_key: idempotencyKey.current,
        payment_method: "cod",
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        recipient_name: customerName,
        line1: String(formData.get("line1") ?? "").trim(),
        city: city.trim(),
        country_code: "BD",
        ...(selectedArea.id
          ? {
              shipping_area_id: /^\d+$/.test(selectedArea.id)
                ? Number(selectedArea.id)
                : selectedArea.id,
            }
          : {}),
        ...(selectedArea.regionCode
          ? { region: selectedArea.regionCode }
          : {}),
        region_code: selectedArea.regionCode,
        ...(selectedArea.area ? { area: selectedArea.area } : {}),
        ...(shippingMethodId
          ? {
              shipping_method_id: /^\d+$/.test(shippingMethodId)
                ? Number(shippingMethodId)
                : shippingMethodId,
            }
          : {}),
        postal_code: postalCode.trim(),
        notes: String(formData.get("order_notes") ?? "").trim(),
        ...(appliedCoupon ? { coupon_code: appliedCoupon } : {}),
      };
      const payload = await apiRequest<unknown>("checkout/place", {
        method: "POST",
        body: JSON.stringify(checkoutPayload),
      });
      const data = unwrapData<Record<string, unknown>>(payload);
      const order = (data?.order ?? data ?? {}) as Record<string, unknown>;
      const orderNumber = String(
        order.order_number ?? order.number ?? order.id ?? "",
      );
      let accountStatus = "";
      if (!user) {
        const name = String(formData.get("name") ?? "");
        const email = String(formData.get("email") ?? "");
        let password = "";
        let accountCreated = false;
        try {
          const passwordBytes = new Uint8Array(32);
          crypto.getRandomValues(passwordBytes);
          password = Array.from(passwordBytes, (byte) =>
            byte.toString(16).padStart(2, "0"),
          ).join("");
          await signUp(name, email, password);
          accountCreated = true;
        } catch {
          if (!password) {
            accountStatus = "failed";
          } else {
            try {
              await signIn(email, password);
            } catch {
              accountStatus = "failed";
            }
          }
        }
        if (accountCreated) {
          try {
            await signIn(email, password);
            accountStatus = "created";
          } catch {
            accountStatus = "verify";
          }
        }
      }
      clearCart();
      const confirmation = new URLSearchParams();
      if (orderNumber) confirmation.set("order", orderNumber);
      if (accountStatus) confirmation.set("account", accountStatus);
      router.push(`/order-success${confirmation.size ? `?${confirmation}` : ""}`);
    } catch (apiError) {
      const validationMessages =
        apiError instanceof ApiError
          ? Object.values(apiError.errors).flat().filter(Boolean)
          : [];
      setError(
        validationMessages.length
          ? [...new Set(validationMessages)].join(" ")
          : apiError instanceof ApiError
            ? apiError.message
            : "Could not place the order.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="checkout-section fix section-padding" style={{ backgroundColor: "#f9f9f9", paddingTop: "60px", paddingBottom: "60px" }}>
      {/* Inline CSS for the modern layout to avoid external dependencies */}
      <style>{`
        .checkout-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          font-family: inherit;
        }
        .checkout-header {
          text-align: center;
          margin-bottom: 40px;
        }
        .checkout-header h2 {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #1a1a1a;
        }
        .checkout-header p {
          color: #666;
          font-size: 16px;
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
        }
        .checkout-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        @media (min-width: 992px) {
          .checkout-grid {
            grid-template-columns: 1.6fr 1fr;
          }
        }
        .checkout-card {
          background: #ffffff;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          border: 1px solid #eaeaea;
        }
        .checkout-card h3 {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 25px;
          padding-bottom: 15px;
          border-bottom: 1px solid #eaeaea;
          color: #1a1a1a;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        @media (min-width: 768px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }
        .form-group {
          display: flex;
          flex-direction: column;
        }
        .form-group label {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;
          color: #333;
        }
        .modern-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 15px;
          transition: all 0.2s ease;
          background-color: #fafafa;
        }
        .modern-select,
        .modern-textarea {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 15px;
          background-color: #fafafa;
        }
        .modern-textarea {
          min-height: 100px;
          resize: vertical;
        }
        .modern-input:focus {
          outline: none;
          border-color: #FFC222;
          background-color: #fff;
          box-shadow: 0 0 0 3px rgba(255, 194, 34, 0.2);
        }
        .summary-list {
          list-style: none;
          padding: 0;
          margin: 0 0 20px 0;
        }
        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          font-size: 15px;
          color: #444;
        }
        .summary-item-qty {
          background: #f0f0f0;
          color: #333;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          margin-right: 10px;
        }
        .summary-totals {
          border-top: 1px solid #eaeaea;
          padding-top: 20px;
          margin-top: 20px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          color: #555;
          font-size: 15px;
        }
        .summary-row.total {
          font-size: 20px;
          font-weight: 700;
          color: #1a1a1a;
          margin-top: 15px;
          padding-top: 15px;
          border-top: 1px solid #eaeaea;
        }
        .summary-row.total span:last-child {
          color: #FFC222;
        }
        .coupon-row {
          display: flex;
          gap: 10px;
          margin: 20px 0;
        }
        .coupon-row .modern-input {
          min-width: 0;
        }
        .coupon-button {
          border: 0;
          border-radius: 8px;
          padding: 0 18px;
          background: #172033;
          color: white;
          font-weight: 600;
        }
        .payment-option {
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #eaeaea;
          border-radius: 8px;
          padding: 16px;
        }
        .place-order-btn {
          width: 100%;
          background-color: #FFC222;
          color: #111;
          border: none;
          padding: 16px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 25px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .place-order-btn:hover {
          background-color: #e5ae1e;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 194, 34, 0.3);
        }
        .place-order-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        .error-msg {
          background-color: #ffebee;
          color: #c62828;
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 14px;
        }
        .empty-cart-msg {
          text-align: center;
          padding: 40px 0;
        }
        .back-link {
          display: inline-block;
          margin-top: 20px;
          color: #666;
          text-decoration: underline;
          font-size: 14px;
        }
        .back-link:hover {
          color: #1a1a1a;
        }
        .spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 3px solid rgba(0,0,0,0.2);
          border-radius: 50%;
          border-top-color: #000;
          animation: spin 1s ease-in-out infinite;
          margin-right: 10px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="checkout-container">

        <div className="checkout-header">
          <h2>Checkout</h2>
          <p>Choose your delivery area to calculate shipping and the final total.</p>
        </div>

        <div className="checkout-grid">

          {/* LEFT COLUMN: Form */}
          <div className="checkout-left">
            {cartItems.length > 0 && (
              <form id="checkout-form" onSubmit={handlePlaceOrder}>
                <div className="checkout-card">
                  <h3>Shipping Information</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="checkout-name">Full Name *</label>
                      <input id="checkout-name" className="modern-input" name="name" placeholder="Your full name" autoComplete="name" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="checkout-phone">Phone Number *</label>
                      <input id="checkout-phone" className="modern-input" name="phone" type="tel" placeholder="017XXXXXXXX" autoComplete="tel" required />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: "20px" }}>
                    <label htmlFor="checkout-email">Email Address *</label>
                    <input id="checkout-email" className="modern-input" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                  </div>

                  <div className="form-group" style={{ marginBottom: "20px" }}>
                    <label htmlFor="checkout-line1">Delivery Address *</label>
                    <textarea id="checkout-line1" className="modern-textarea" name="line1" placeholder="House No, Road No, Area..." autoComplete="street-address" required />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="checkout-city">City / Region *</label>
                      <select
                        id="checkout-city"
                        className="modern-select"
                        name="city"
                        value={city}
                        onChange={(event) => {
                          setCity(event.target.value);
                          setAreaId("");
                          setQuoteLoading(false);
                          setQuoteError("");
                          setShippingFee(null);
                          setQuotedSubtotal(null);
                          setQuotedTotal(null);
                        }}
                        disabled={areasLoading || cities.length === 0}
                        required
                      >
                        <option value="">
                          {areasLoading ? "Loading cities..." : "Select City"}
                        </option>
                        {cities.map((cityName) => (
                          <option key={cityName} value={cityName}>
                            {cityName}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="checkout-area">Area / Thana *</label>
                      <select
                        id="checkout-area"
                        className="modern-select"
                        name="shipping_area"
                        value={areaId}
                        onChange={(event) => {
                          const nextAreaId = event.target.value;
                          setAreaId(nextAreaId);
                          setQuoteLoading(Boolean(nextAreaId));
                          setQuoteError("");
                          setShippingFee(null);
                          setQuotedSubtotal(null);
                          setQuotedTotal(null);
                        }}
                        disabled={!city || cityAreas.length === 0}
                        required
                      >
                        <option value="">Select Area</option>
                        {cityAreas.map((area) => (
                          <option key={area.key} value={area.key}>
                            {area.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-postal">Postal / ZIP Code</label>
                    <input
                      id="checkout-postal"
                      className="modern-input"
                      name="postal_code"
                      value={postalCode}
                      onChange={(event) => {
                        setPostalCode(event.target.value);
                        setQuoteLoading(Boolean(areaId));
                        setQuoteError("");
                        setShippingFee(null);
                        setQuotedSubtotal(null);
                        setQuotedTotal(null);
                      }}
                      placeholder="1200"
                      autoComplete="postal-code"
                    />
                  </div>

                  {areasError && (
                    <p className="error-msg" role="alert">{areasError}</p>
                  )}
                  {shippingMethodRequired && (
                    <div className="form-group mt-3">
                      <label htmlFor="checkout-shipping-method">Shipping Method *</label>
                      <select
                        id="checkout-shipping-method"
                        className="modern-select"
                        value={shippingMethodId}
                        onChange={(event) => {
                          setShippingMethodId(event.target.value);
                          setQuoteLoading(Boolean(areaId && event.target.value));
                          setQuoteError("");
                          setShippingFee(null);
                          setQuotedSubtotal(null);
                          setQuotedTotal(null);
                        }}
                        required
                      >
                        <option value="">Select a shipping method</option>
                        {shippingMethods.map((method) => (
                          <option key={method.id} value={method.id}>
                            {method.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="checkout-card">
                  <h3>Payment Method</h3>
                  <label className="payment-option">
                    <input type="radio" name="payment_method" value="cod" defaultChecked />
                    <span>
                      <strong>Cash on Delivery</strong>
                      <br />
                      Pay securely when your order arrives
                    </span>
                  </label>
                </div>

                <div className="checkout-card">
                  <h3>Order Notes (Optional)</h3>
                  <textarea
                    className="modern-textarea"
                    name="order_notes"
                    placeholder="Any special instructions?"
                  />
                </div>
                {error && <div className="error-msg" role="alert">{error}</div>}
              </form>
            )}

            {cartItems.length === 0 && !cartLoading && (
              <div className="checkout-card empty-cart-msg">
                <p>Your cart is currently empty.</p>
                <Link href="/shop" className="theme-btn mt-3" style={{ display: "inline-block", marginTop: "15px" }}>
                  Browse Menu
                </Link>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <div className="checkout-right">
            <div className="checkout-card" style={{ position: "sticky", top: "100px" }}>
              <h3>Order Summary</h3>

              {cartLoading ? (
                <p>Loading your cart...</p>
              ) : cartItems.length > 0 ? (
                <>
                  <ul className="summary-list">
                    {cartItems.map(({ product, quantity }) => (
                      <li key={product.id} className="summary-item">
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <span className="summary-item-qty">{quantity}x</span>
                          <span>{product.name}</span>
                        </div>
                        <span style={{ fontWeight: "600" }}>
                          {formatPrice(product.price * quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="coupon-row">
                    <input
                      className="modern-input"
                      value={couponInput}
                      onChange={(event) => setCouponInput(event.target.value)}
                      placeholder="Coupon code"
                      aria-label="Coupon code"
                    />
                    <button
                      type="button"
                      className="coupon-button"
                      onClick={handleApplyCoupon}
                      disabled={quoteLoading || !areaId}
                    >
                      Apply
                    </button>
                  </div>

                  <div className="summary-totals">
                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span>{formatPrice(quotedSubtotal ?? cartSubtotal)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Delivery</span>
                      <span style={{ color: "#2e7d32", fontWeight: "500" }}>
                        {quoteLoading
                          ? "Calculating..."
                          : shippingFee === null
                            ? "Select address to calculate"
                            : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="summary-row total">
                      <span>Total Payable</span>
                      <span>
                        {quotedTotal === null
                          ? "—"
                          : formatPrice(quotedTotal)}
                      </span>
                    </div>
                  </div>
                  {appliedCoupon && (
                    <p className="mb-2">Coupon applied: {appliedCoupon}</p>
                  )}
                  {quoteError && <p className="error-msg" role="alert">{quoteError}</p>}

                  {/* Using type="submit" and form="checkout-form" links this button to the form on the left */}
                  <button
                    type="submit"
                    form="checkout-form"
                    className="place-order-btn"
                    disabled={
                      submitting ||
                      areasLoading ||
                      !areaId ||
                      quoteLoading ||
                      shippingFee === null ||
                      quotedTotal === null ||
                      Boolean(areasError)
                    }
                  >
                    {submitting ? (
                      <>
                        <span className="spinner"></span> Processing...
                      </>
                    ) : (
                      quotedTotal === null
                        ? "Place Order (COD)"
                        : `Place Order (${formatPrice(quotedTotal)})`
                    )}
                  </button>
                </>
              ) : (
                <p>No items in cart.</p>
              )}

              <div style={{ textAlign: "center" }}>
                <Link href="/shop" className="back-link">
                  Return to menu
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}