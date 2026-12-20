"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { formatPrice } from "@/components/shop/products";
import { SiteInformationResponse } from "@/lib/site-information";

type SiteSettings = SiteInformationResponse["settings"];

type InvoiceItem = Record<string, unknown> & {
  id?: number | string;
  name?: string;
  product_name?: string;
  quantity?: number;
  sku?: string;
};

type InvoiceOrder = Record<string, unknown> & {
  id?: number | string;
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  subtotal_minor?: number;
  shipping_total_minor?: number;
  delivery_fee_minor?: number;
  discount_total_minor?: number;
  tax_total_minor?: number;
  created_at?: string;
  items?: InvoiceItem[];
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function money(order: InvoiceOrder, amount: unknown) {
  return typeof amount === "number"
    ? formatPrice(amount / 100, order.currency_code ?? "BDT")
    : "—";
}

function firstNumber(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    if (typeof record[key] === "number") return record[key] as number;
  }
  return undefined;
}

function formatPhoneDisplay(rawPhone?: string | null): string {
  if (!rawPhone) return "";
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone;
}

function displayDate(value: unknown) {
  if (typeof value !== "string") return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    }).format(date);
}

function addressLines(value: unknown) {
  const address = object(value);
  return [
    address.recipient_name ?? address.name,
    address.line1 ?? address.address_line_1 ?? address.address,
    address.line2 ?? address.address_line_2,
    [address.city, address.region ?? address.region_name, address.postal_code]
      .filter(Boolean)
      .join(", "),
    address.country ?? address.country_name ?? address.country_code,
    address.phone,
  ]
    .filter(
      (line): line is string | number =>
        typeof line === "string" || typeof line === "number",
    )
    .map(String);
}

export default function InvoiceContent({
  settings,
}: {
  settings?: SiteSettings | null;
}) {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") ?? "";
  const [order, setOrder] = useState<InvoiceOrder>();
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState("");
  const [logoError, setLogoError] = useState(false);

  const companyName = settings?.website_name || "Khalil Biryani House";
  const companyTagline = settings?.site_motto || companyName;
  const rawPhone = settings?.contact?.phones?.[0]?.phone ?? "";
  const phoneDisplay = formatPhoneDisplay(rawPhone) || rawPhone;
  const websiteUrl =
    settings?.seo?.site_url || "https://khalilbiryanijamaica.com";
  const logoSrc =
    settings?.branding?.site_logo_black ||
    settings?.branding?.site_logo_white ||
    "/logo-main.svg";

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    void apiRequest<unknown>(`orders/${encodeURIComponent(orderId)}`)
      .then((payload) => {
        if (cancelled) return;
        const data = object(unwrapData<unknown>(payload));
        setOrder(object(data.order ?? data) as InvoiceOrder);
      })
      .catch((requestError: unknown) => {
        if (!cancelled) {
          setError(
            requestError instanceof ApiError && requestError.status === 401
              ? "Sign in to view this invoice."
              : requestError instanceof ApiError && requestError.status === 404
                ? "This order could not be found in your account."
                : requestError instanceof Error
                  ? requestError.message
                  : "Could not load the invoice.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  useEffect(() => {
    const onBeforePrint = () => {
      document.documentElement.classList.add("kbh-is-printing");
    };
    const onAfterPrint = () => {
      document.documentElement.classList.remove("kbh-is-printing");
    };

    window.addEventListener("beforeprint", onBeforePrint);
    window.addEventListener("afterprint", onAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener("afterprint", onAfterPrint);
    };
  }, []);

  const handlePrint = () => {
    document.documentElement.classList.add("kbh-is-printing");
    window.print();
    setTimeout(() => {
      document.documentElement.classList.remove("kbh-is-printing");
    }, 300);
  };

  const displayError =
    error ||
    (!orderId
      ? "Choose an order from your order history to view its invoice."
      : "");
  const shippingAddress =
    order?.shipping_address ||
    order?.shippingAddress ||
    order?.delivery_address ||
    order?.address;
  const lines = addressLines(shippingAddress);
  const subtotal = order
    ? firstNumber(order, ["subtotal_minor", "items_subtotal_minor"])
    : undefined;
  const shipping = order
    ? firstNumber(order, [
      "shipping_total_minor",
      "delivery_fee_minor",
      "shipping_minor",
    ])
    : undefined;
  const discount = order
    ? firstNumber(order, ["discount_total_minor", "discount_minor"])
    : undefined;
  const tax = order
    ? firstNumber(order, ["tax_total_minor", "tax_minor"])
    : undefined;

  const billToName = String(
    order?.customer_name ?? order?.recipient_name ?? "Customer",
  );
  const invoiceNo = String(
    order?.order_number ?? order?.number ?? order?.id ?? "—",
  );

  return (
    <div className="kbh-invoice-page">
      {/* Top Actions (Hidden on Print) */}
      <div className="kbh-invoice-actions kbh-no-print">
        <Link href="/my-orders" className="kbh-back-link">
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          <span>Back to Orders</span>
        </Link>

        <button
          type="button"
          className="kbh-print-btn"
          onClick={handlePrint}
        >
          <i className="fa-solid fa-print" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div className="kbh-state-card kbh-no-print">
          <div className="spinner-border mb-2 text-warning" role="status" />
          <p className="mb-0">Loading invoice...</p>
        </div>
      )}

      {displayError && (
        <div
          className="alert alert-danger d-flex align-items-center justify-content-between rounded-4 shadow-sm kbh-no-print"
          role="alert"
        >
          <div className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
            <span>{displayError}</span>
          </div>
          {displayError === "Sign in to view this invoice." && (
            <Link
              href="/sign-in"
              className="btn btn-sm btn-outline-danger fw-bold px-3 rounded-2"
            >
              Sign in
            </Link>
          )}
        </div>
      )}

      {/* Invoice Paper Layout */}
      {orderId && order && (
        <article id="kbh-printable-invoice" className="kbh-invoice-sheet">
          {/* 1. Dark Hero Header */}
          <header className="kbh-inv-hero">
            <div className="kbh-inv-hero-left">
              <div className="kbh-inv-brand-box">
                {!logoError ? (
                  <img
                    src={logoSrc}
                    alt={companyName}
                    className="kbh-inv-logo-img"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="kbh-inv-logo-fallback">
                    {companyName}
                  </span>
                )}
              </div>
              <div className="kbh-inv-hero-divider" aria-hidden="true" />
              <div className="kbh-inv-title-block">
                <span className="kbh-inv-title">INVOICE</span>
                <span className="kbh-inv-subtitle">{companyTagline}</span>
              </div>
            </div>

            <div className="kbh-inv-hero-image" aria-hidden="true">
              <img src="/breadcrumb-page.jpeg" alt="" />
            </div>
          </header>

          {/* 2. Main Body */}
          <div className="kbh-inv-body">
            {/* Meta Row */}
            <section className="kbh-inv-meta-row">
              <div className="kbh-inv-to-block">
                <div className="kbh-inv-section-label">INVOICE TO:</div>
                <div className="kbh-inv-customer-name">{billToName}</div>
                {typeof order.customer_email === "string" && (
                  <div className="kbh-inv-meta-line">{order.customer_email}</div>
                )}
                {typeof order.customer_phone === "string" && (
                  <div className="kbh-inv-meta-line">{order.customer_phone}</div>
                )}
                {lines.length > 0 && (
                  <div className="kbh-inv-address-lines">
                    {lines.map((line, idx) => (
                      <div key={`${line}-${idx}`} className="kbh-inv-meta-line">
                        {line}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="kbh-inv-info-block">
                <div className="kbh-inv-info-pair">
                  <span className="kbh-inv-info-key">INVOICE#:</span>
                  <span className="kbh-inv-info-val">{invoiceNo}</span>
                </div>
                <div className="kbh-inv-info-pair">
                  <span className="kbh-inv-info-key">DATE:</span>
                  <span className="kbh-inv-info-val">
                    {displayDate(order.created_at)}
                  </span>
                </div>
                <div className="kbh-inv-status-row">
                  <span className="kbh-inv-status-pill">
                    {String(order.status ?? "Processing")}
                  </span>
                </div>
              </div>
            </section>

            {/* Items Table */}
            <div className="kbh-inv-table-wrap">
              <table className="kbh-inv-table">
                <colgroup>
                  <col className="kbh-cg-sl" />
                  <col className="kbh-cg-desc" />
                  <col className="kbh-cg-price" />
                  <col className="kbh-cg-qty" />
                  <col className="kbh-cg-total" />
                </colgroup>
                <thead>
                  <tr>
                    <th className="kbh-col-sl">SL.</th>
                    <th className="kbh-col-desc">ITEM DESCRIPTION</th>
                    <th className="kbh-col-price">PRICE</th>
                    <th className="kbh-col-qty">QTY.</th>
                    <th className="kbh-col-total">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.items || []).map((item, index) => {
                    const quantity =
                      typeof item.quantity === "number" ? item.quantity : 1;
                    const unit = firstNumber(item, [
                      "unit_price_minor",
                      "price_minor",
                    ]);
                    const lineTotal =
                      firstNumber(item, ["line_total_minor", "total_minor"]) ??
                      (unit === undefined ? undefined : unit * quantity);
                    return (
                      <tr key={String(item.id || index)}>
                        <td className="kbh-col-sl">{index + 1}</td>
                        <td className="kbh-col-desc">
                          <div className="kbh-item-title">
                            {String(
                              item.product_name || item.name || "Product",
                            )}
                          </div>
                          {item.sku && (
                            <div className="kbh-inv-sku-text">
                              SKU: {String(item.sku)}
                            </div>
                          )}
                        </td>
                        <td className="kbh-col-price">{money(order, unit)}</td>
                        <td className="kbh-col-qty">{quantity}</td>
                        <td className="kbh-col-total">
                          <strong>{money(order, lineTotal)}</strong>
                        </td>
                      </tr>
                    );
                  })}
                  {!order.items?.length && (
                    <tr>
                      <td colSpan={5} className="kbh-inv-empty-row">
                        Item details are unavailable for this order.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom Summary & Notes Row */}
            <section className="kbh-inv-bottom-grid">
              <div className="kbh-inv-notes-col">
                <p className="kbh-inv-thank-you">Thank you for your business</p>

                <div className="kbh-inv-note-box">
                  <div className="kbh-inv-note-title">Payment Info:</div>
                  <div className="kbh-inv-note-line">
                    Method: Cash on Delivery
                  </div>
                  <div className="kbh-inv-note-line">
                    Order Status: {String(order.status ?? "Placed")}
                  </div>
                </div>

                <div className="kbh-inv-note-box">
                  <div className="kbh-inv-note-title">Terms &amp; Conditions</div>
                  <p className="kbh-inv-note-text">
                    Freshly prepared by {companyName}. For delivery assistance
                    or catering inquiries, please contact us with your invoice
                    number.
                  </p>
                </div>
              </div>

              <div className="kbh-inv-totals-col">
                {subtotal !== undefined && (
                  <div className="kbh-inv-total-row">
                    <span>SUB TOTAL:</span>
                    <strong>{money(order, subtotal)}</strong>
                  </div>
                )}
                {shipping !== undefined && (
                  <div className="kbh-inv-total-row">
                    <span>DELIVERY:</span>
                    <strong>{money(order, shipping)}</strong>
                  </div>
                )}
                {discount !== undefined && (
                  <div className="kbh-inv-total-row">
                    <span>DISCOUNT:</span>
                    <strong className="kbh-inv-discount">
                      −{money(order, discount)}
                    </strong>
                  </div>
                )}
                {tax !== undefined && (
                  <div className="kbh-inv-total-row">
                    <span>TAX:</span>
                    <strong>{money(order, tax)}</strong>
                  </div>
                )}

                <div className="kbh-inv-grand-total">
                  <span>TOTAL:</span>
                  <strong>{money(order, order.total_minor)}</strong>
                </div>

                <div className="kbh-inv-sign-line" aria-hidden="true">
                  <span>Authorised Sign</span>
                </div>
              </div>
            </section>
          </div>

          {/* 3. Bottom Dark Contact Bar */}
          <footer className="kbh-inv-footer-bar">
            {phoneDisplay && (
              <>
                <span>
                  <i className="fa-solid fa-phone me-2" aria-hidden="true" />
                  {phoneDisplay}
                </span>
                <span className="kbh-inv-dot" aria-hidden="true">
                  |
                </span>
              </>
            )}
            <span>
              <i className="fa-solid fa-globe me-2" aria-hidden="true" />
              {websiteUrl}
            </span>
          </footer>
        </article>
      )}

      <style jsx global>{`
        .kbh-invoice-page {
          padding-bottom: 36px;
          font-family: "Inter", system-ui, -apple-system, sans-serif;
        }

        .kbh-invoice-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          max-width: 850px;
          margin: 0 auto 20px;
        }

        .kbh-back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 10px;
          background: #ffffff;
          border: 1px solid #e0e0e0;
          color: #222222;
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
        }

        .kbh-back-link:hover {
          border-color: #ffc222;
          color: #000000;
        }

        .kbh-print-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 10px;
          border: none;
          background: #ffc222;
          color: #171717;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(255, 194, 34, 0.35);
          transition: all 0.2s ease;
        }

        .kbh-print-btn:hover {
          transform: translateY(-1px);
          background: #f5b614;
        }

        .kbh-state-card {
          max-width: 850px;
          margin: 0 auto;
          padding: 40px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px dashed #cccccc;
          text-align: center;
        }

        .kbh-invoice-sheet {
          max-width: 850px;
          margin: 0 auto;
          background: #ffffff;
          color: #262626;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(0, 0, 0, 0.08);
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.08);
        }

        .kbh-inv-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 26px 40px;
          background: #1a1a1a;
          color: #ffffff;
          position: relative;
          overflow: hidden;
          border-bottom: 4px solid #ffc222;
        }

        .kbh-inv-hero-left {
          display: flex;
          align-items: center;
          gap: 20px;
          z-index: 2;
        }

        .kbh-inv-brand-box {
          background: #ffffff;
          padding: 8px 14px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .kbh-inv-logo-img {
          height: 40px;
          width: auto;
          display: block;
        }

        .kbh-inv-logo-fallback {
          font-weight: 800;
          color: #171717;
          font-size: 0.95rem;
        }

        .kbh-inv-hero-divider {
          width: 1px;
          height: 44px;
          background: rgba(255, 255, 255, 0.25);
          flex-shrink: 0;
        }

        .kbh-inv-title-block {
          display: flex;
          flex-direction: column;
        }

        .kbh-inv-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          line-height: 1;
          color: #ffffff;
        }

        .kbh-inv-subtitle {
          font-size: 0.72rem;
          color: #ffc222;
          letter-spacing: 0.1em;
          margin-top: 5px;
          text-transform: uppercase;
          font-weight: 600;
        }

        .kbh-inv-hero-image {
          position: absolute;
          top: 0;
          right: 0;
          width: 38%;
          height: 100%;
          opacity: 0.75;
          mask-image: linear-gradient(to left, black 25%, transparent 100%);
          -webkit-mask-image: linear-gradient(to left, black 25%, transparent 100%);
        }

        .kbh-inv-hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .kbh-inv-body {
          padding: 36px 40px 32px;
          background: #ffffff;
        }

        .kbh-inv-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          margin-bottom: 32px;
        }

        .kbh-inv-section-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #888888;
          letter-spacing: 0.06em;
          margin-bottom: 6px;
        }

        .kbh-inv-customer-name {
          font-size: 1.15rem;
          font-weight: 800;
          color: #171717;
          margin-bottom: 4px;
        }

        .kbh-inv-meta-line {
          font-size: 0.85rem;
          color: #555555;
          line-height: 1.55;
        }

        .kbh-inv-info-block {
          text-align: right;
          min-width: 220px;
        }

        .kbh-inv-info-pair {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          font-size: 0.85rem;
          margin-bottom: 6px;
        }

        .kbh-inv-info-key {
          font-weight: 700;
          color: #888888;
        }

        .kbh-inv-info-val {
          font-weight: 700;
          color: #171717;
        }

        .kbh-inv-status-row {
          margin-top: 8px;
          display: flex;
          justify-content: flex-end;
        }

        .kbh-inv-status-pill {
          padding: 4px 12px;
          border-radius: 999px;
          background: #e8f7ed;
          color: #16803c;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        /* Compact SL & QTY, Wide DESCRIPTION */
        .kbh-inv-table-wrap {
          margin-bottom: 32px;
          width: 100%;
          overflow-x: auto;
        }

        .kbh-inv-table {
          width: 100%;
          table-layout: fixed;
          border-collapse: collapse;
          font-size: 0.88rem;
        }

        .kbh-cg-sl {
          width: 48px;
        }

        .kbh-cg-desc {
          width: auto;
        }

        .kbh-cg-price {
          width: 118px;
        }

        .kbh-cg-qty {
          width: 64px;
        }

        .kbh-cg-total {
          width: 126px;
        }

        .kbh-inv-table thead th {
          background: #1a1a1a;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.74rem;
          letter-spacing: 0.05em;
          padding: 11px 10px;
          text-align: left;
          white-space: nowrap;
        }

        .kbh-inv-table tbody tr:nth-child(even) td {
          background: #f6f7f9;
        }

        .kbh-inv-table tbody td {
          padding: 12px 10px;
          border-bottom: 1px solid #eeeeee;
          color: #2b2b2b;
          vertical-align: middle;
        }

        .kbh-col-sl {
          padding-left: 8px !important;
          padding-right: 4px !important;
          text-align: center !important;
          color: #666666;
          font-weight: 600;
        }

        .kbh-col-desc {
          padding-left: 12px !important;
          padding-right: 14px !important;
          text-align: left !important;
          word-break: break-word;
        }

        .kbh-item-title {
          font-weight: 700;
          font-size: 0.92rem;
          color: #171717;
          line-height: 1.35;
        }

        .kbh-col-price,
        .kbh-col-total {
          text-align: right !important;
          white-space: nowrap;
        }

        .kbh-col-qty {
          padding-left: 4px !important;
          padding-right: 4px !important;
          text-align: center !important;
          white-space: nowrap;
          font-weight: 600;
        }

        .kbh-inv-sku-text {
          font-size: 0.75rem;
          color: #6c757d;
          margin-top: 3px;
          white-space: nowrap;
        }

        .kbh-inv-empty-row {
          text-align: center;
          padding: 24px !important;
          color: #777777;
        }

        /* Bottom Section */
        .kbh-inv-bottom-grid {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 36px;
        }

        .kbh-inv-notes-col {
          flex: 1 1 52%;
        }

        .kbh-inv-thank-you {
          font-size: 1.05rem;
          font-weight: 800;
          color: #171717;
          margin-bottom: 14px;
        }

        .kbh-inv-note-box {
          margin-bottom: 14px;
        }

        .kbh-inv-note-title {
          font-size: 0.76rem;
          font-weight: 700;
          color: #171717;
          margin-bottom: 3px;
        }

        .kbh-inv-note-line {
          font-size: 0.8rem;
          color: #555555;
        }

        .kbh-inv-note-text {
          font-size: 0.78rem;
          color: #777777;
          line-height: 1.5;
          margin: 0;
        }

        .kbh-inv-totals-col {
          flex: 0 0 290px;
          margin-left: auto;
        }

        .kbh-inv-total-row {
          display: flex;
          justify-content: space-between;
          padding: 7px 4px;
          font-size: 0.86rem;
          color: #444444;
          border-bottom: 1px solid #f1f1f1;
        }

        .kbh-inv-total-row span {
          font-weight: 600;
          font-size: 0.78rem;
          letter-spacing: 0.04em;
        }

        .kbh-inv-discount {
          color: #16803c;
        }

        .kbh-inv-grand-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
          padding: 13px 18px;
          border-radius: 6px;
          background: #ffc222;
          color: #171717;
          font-weight: 800;
          font-size: 1.05rem;
        }

        .kbh-inv-sign-line {
          margin-top: 34px;
          text-align: center;
          border-top: 1px solid #d4d4d4;
          padding-top: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #777777;
        }

        .kbh-inv-footer-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          padding: 13px 24px;
          background: #1a1a1a;
          color: #ffc222;
          font-size: 0.8rem;
          font-weight: 600;
          border-top: 3px solid #e64103;
        }

        .kbh-inv-dot {
          color: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 768px) {
          .kbh-inv-hero {
            padding: 20px;
          }
          .kbh-inv-body {
            padding: 22px 18px;
          }
          .kbh-inv-meta-row,
          .kbh-inv-bottom-grid {
            flex-direction: column;
            gap: 20px;
          }
          .kbh-inv-info-block,
          .kbh-inv-info-pair,
          .kbh-inv-status-row {
            justify-content: flex-start;
            text-align: left;
          }
          .kbh-inv-totals-col {
            width: 100%;
            flex: 1 1 100%;
          }
          .kbh-inv-table {
            table-layout: auto;
          }
        }

        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }

          html,
          html.kbh-is-printing,
          body {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            overflow: hidden !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }

          main,
          section,
          div.container,
          div.container-fluid,
          div.row,
          [class*="col-"],
          [class*="account"],
          [class*="wrapper"],
          [class*="content"],
          [class*="section"] {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            flex: 0 0 100% !important;
            transform: none !important;
            box-shadow: none !important;
            border: 0 !important;
            background: transparent !important;
          }

          header:not(.kbh-inv-hero),
          footer:not(.kbh-inv-footer-bar),
          nav,
          aside,
          .breadcrumb-wrapper,
          .page-banner,
          .kbh-no-print {
            display: none !important;
            height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .kbh-invoice-page {
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }

          #kbh-printable-invoice.kbh-invoice-sheet {
            width: 100% !important;
            min-width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          .kbh-inv-hero {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding: 22px 34px !important;
            background-color: #1a1a1a !important;
            box-shadow: inset 0 0 0 1000px #1a1a1a !important;
            color: #ffffff !important;
            border-bottom: 4px solid #ffc222 !important;
          }

          .kbh-inv-brand-box {
            background-color: #ffffff !important;
            box-shadow: inset 0 0 0 1000px #ffffff !important;
            padding: 7px 14px !important;
          }

          .kbh-inv-logo-img {
            height: 38px !important;
            width: auto !important;
          }

          .kbh-inv-title {
            font-size: 1.9rem !important;
            color: #ffffff !important;
          }

          .kbh-inv-subtitle {
            color: #ffc222 !important;
          }

          .kbh-inv-hero-image {
            display: block !important;
            width: 36% !important;
            opacity: 0.72 !important;
          }

          .kbh-inv-body {
            padding: 28px 34px 24px !important;
            background-color: #ffffff !important;
          }

          .kbh-inv-meta-row {
            display: flex !important;
            flex-direction: row !important;
            justify-content: space-between !important;
            margin-bottom: 22px !important;
          }

          .kbh-inv-table-wrap {
            margin-bottom: 22px !important;
          }

          .kbh-inv-table {
            table-layout: fixed !important;
            width: 100% !important;
          }

          .kbh-cg-sl {
            width: 46px !important;
          }

          .kbh-cg-desc {
            width: auto !important;
          }

          .kbh-cg-price {
            width: 115px !important;
          }

          .kbh-cg-qty {
            width: 58px !important;
          }

          .kbh-cg-total {
            width: 122px !important;
          }

          .kbh-inv-table thead th {
            background-color: #1a1a1a !important;
            box-shadow: inset 0 0 0 1000px #1a1a1a !important;
            color: #ffffff !important;
            padding: 10px 10px !important;
          }

          .kbh-inv-table tbody tr:nth-child(even) td {
            background-color: #f4f5f7 !important;
            box-shadow: inset 0 0 0 1000px #f4f5f7 !important;
          }

          .kbh-inv-table tbody td {
            padding: 11px 10px !important;
          }

          .kbh-inv-bottom-grid {
            display: flex !important;
            flex-direction: row !important;
            justify-content: space-between !important;
            gap: 28px !important;
          }

          .kbh-inv-totals-col {
            flex: 0 0 270px !important;
          }

          .kbh-inv-grand-total {
            background-color: #ffc222 !important;
            box-shadow: inset 0 0 0 1000px #ffc222 !important;
            color: #171717 !important;
            padding: 11px 16px !important;
          }

          .kbh-inv-sign-line {
            margin-top: 24px !important;
          }

          .kbh-inv-footer-bar {
            display: flex !important;
            flex-direction: row !important;
            justify-content: center !important;
            padding: 12px 24px !important;
            background-color: #1a1a1a !important;
            box-shadow: inset 0 0 0 1000px #1a1a1a !important;
            color: #ffc222 !important;
            border-top: 3px solid #e64103 !important;
          }
        }
      `}</style>
    </div>
  );
}