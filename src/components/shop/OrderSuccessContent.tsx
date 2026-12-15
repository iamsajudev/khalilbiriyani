"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { formatPrice } from "./products";

type OrderDetails = Record<string, unknown> & {
  id?: number | string;
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  items?: Array<Record<string, unknown> & {
    id?: number | string;
    name?: string;
    product_name?: string;
    quantity?: number;
  }>;
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function orderFrom(payload: unknown): OrderDetails {
  const data = object(unwrapData<unknown>(payload));
  return object(data.order ?? data) as OrderDetails;
}

function ordersFrom(payload: unknown): OrderDetails[] {
  let data: unknown = unwrapData<unknown>(payload);
  for (let depth = 0; depth < 3; depth += 1) {
    if (Array.isArray(data)) return data.map((row) => object(row) as OrderDetails);
    const record = object(data);
    const rows = record.orders ?? record.results ?? record.data;
    if (Array.isArray(rows)) return rows.map((row) => object(row) as OrderDetails);
    data = rows;
  }
  return [];
}

function invoiceHref(order: OrderDetails) {
  const id = order.id ?? order.order_number ?? order.number;
  return `/my-account/invoice?order=${encodeURIComponent(String(id ?? ""))}`;
}

export default function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "";
  const accountStatus = searchParams.get("account");
  const [order, setOrder] = useState<OrderDetails>();
  const [customerOrder, setCustomerOrder] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(orderNumber));
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!orderNumber) return;
    let cancelled = false;
    const loadOrder = async () => {
      setLoading(true);
      setError("");
      setOrder(undefined);
      setCustomerOrder(false);
      try {
        const customerOrders = await apiRequest<unknown>("orders");
        const matchingOrder = ordersFrom(customerOrders).find(
          (candidate) =>
            String(candidate.order_number ?? candidate.number ?? "") === orderNumber,
        );
        if (matchingOrder) {
          if (!cancelled) setCustomerOrder(true);
          const orderId = matchingOrder.id;
          if (orderId !== undefined && orderId !== null) {
            try {
              const details = await apiRequest<unknown>(
                `orders/${encodeURIComponent(String(orderId))}`,
              );
              if (!cancelled) setOrder(orderFrom(details));
              return;
            } catch {
              if (!cancelled) {
                setOrder(matchingOrder);
                setError("Your order is confirmed. Some order details are temporarily unavailable.");
              }
              return;
            }
          }
          if (!cancelled) setOrder(matchingOrder);
          return;
        }
      } catch (requestError) {
        if (
          !(requestError instanceof ApiError) ||
          ![401, 403].includes(requestError.status)
        ) {
          throw requestError;
        }
      }

      const guestOrder = await apiRequest<unknown>(
        `guest/orders/${encodeURIComponent(orderNumber)}`,
      );
      if (!cancelled) setOrder(orderFrom(guestOrder));
    };

    void loadOrder()
      .catch((requestError: unknown) => {
        if (!cancelled) {
          setError(
            requestError instanceof ApiError && requestError.status === 404
              ? "Your order is confirmed, but its details are not available yet. You can check your order history or try again shortly."
              : requestError instanceof ApiError &&
                  (requestError.status >= 500 || requestError.message === "Request failed.")
                ? "Your order is confirmed, but we could not retrieve its details right now. Check your order history or try again shortly."
              : requestError instanceof Error
                ? requestError.message
                : "Your order is confirmed, but we could not load its details.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderNumber, retry]);

  const displayError = orderNumber ? error : "";

  return (
    <section className="section-padding order-confirmation">
      <div className="container">
        <article className="order-confirmation-card">
          <div className="order-confirmation-success-icon" aria-hidden="true">
            <i className="fa-solid fa-check" />
          </div>
          <p className="order-confirmation-eyebrow">ORDER RECEIVED</p>
          <h1>Thank you for your order!</h1>
          <p className="order-confirmation-intro" role="status">
            {orderNumber
              ? `Your order ${orderNumber} has been placed successfully.`
              : "Your order has been placed successfully."}
          </p>

          {accountStatus === "created" && (
            <p className="order-account-note" role="status">
              Your account was created and you are signed in. Set a password to
              make future sign-ins easier.
            </p>
          )}
          {accountStatus === "verify" && (
            <p className="order-account-note" role="status">
              Your account was created, but needs email verification before you
              can sign in.
            </p>
          )}
          {accountStatus === "failed" && (
            <p className="order-account-note" role="status">
              Your order is confirmed. We could not sign you in automatically;
              you can sign in or reset your password.
            </p>
          )}

          {loading && (
            <div className="order-details-message" role="status">
              Loading your order details...
            </div>
          )}
          {displayError && (
            <div className="order-details-message order-details-error" role="status">
              <p>{displayError}</p>
              <button type="button" onClick={() => setRetry((value) => value + 1)}>
                Try again
              </button>
            </div>
          )}
          {order && (
            <div className="order-summary">
              <div>
                <span>Order number</span>
                <strong>{String(order.order_number ?? order.number ?? orderNumber)}</strong>
              </div>
              {order.status && (
                <div>
                  <span>Status</span>
                  <strong className="order-summary-status">{order.status}</strong>
                </div>
              )}
              {typeof order.total_minor === "number" && (
                <div>
                  <span>Order total</span>
                  <strong>
                    {formatPrice(order.total_minor / 100, order.currency_code ?? "BDT")}
                  </strong>
                </div>
              )}
              {Array.isArray(order.items) && order.items.length > 0 && (
                <div className="order-summary-items">
                  <span>Items</span>
                  <ul>
                    {order.items.map((item, index) => (
                      <li key={String(item.id ?? index)}>
                        {String(item.product_name ?? item.name ?? "Product")}
                        {item.quantity ? ` × ${item.quantity}` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="order-confirmation-actions">
            <Link href="/my-account" className="theme-btn">Go to my account</Link>
            {order && customerOrder && (
              <Link href={invoiceHref(order)} className="theme-btn alt-color radius-xs">
                View invoice
              </Link>
            )}
            <Link href="/my-orders" className="order-confirmation-text-link">
              My orders
            </Link>
            <Link href="/order-tracking" className="order-confirmation-text-link">
              Track order
            </Link>
            <Link href="/shop" className="order-confirmation-text-link">
              Continue shopping
            </Link>
            {accountStatus === "created" && (
              <Link href="/forget-password" className="order-confirmation-text-link">
                Set your password
              </Link>
            )}
            {(accountStatus === "verify" || accountStatus === "failed") && (
              <Link href="/sign-in" className="order-confirmation-text-link">
                Sign in
              </Link>
            )}
          </div>
        </article>
      </div>
      <style jsx>{`
        .order-confirmation-card {
          max-width: 760px;
          margin: 0 auto;
          padding: clamp(24px, 5vw, 52px);
          border: 1px solid #eee;
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 16px 50px rgba(28, 24, 21, 0.08);
          text-align: center;
        }
        .order-confirmation-success-icon {
          display: grid;
          width: 70px;
          height: 70px;
          margin: 0 auto 18px;
          place-items: center;
          border-radius: 50%;
          background: #e8f7ed;
          color: #16803c;
          font-size: 30px;
        }
        .order-confirmation-eyebrow {
          margin: 0;
          color: #e64103;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.14em;
        }
        .order-confirmation-card h1 {
          margin: 8px 0 10px;
          color: #202020;
          font-size: clamp(28px, 4vw, 40px);
        }
        .order-confirmation-intro {
          margin: 0;
          color: #666;
        }
        .order-account-note {
          margin: 18px 0 0;
          padding: 12px 16px;
          border-radius: 9px;
          background: #fff8e6;
          color: #694f00;
          text-align: left;
        }
        .order-details-message {
          margin-top: 22px;
          padding: 14px;
          border-radius: 10px;
          background: #f7f7f7;
          color: #555;
        }
        .order-details-error {
          background: #fff8e6;
          color: #694f00;
        }
        .order-details-error p {
          margin: 0 0 8px;
        }
        .order-details-error button {
          border: 0;
          background: transparent;
          color: #e64103;
          cursor: pointer;
          font-weight: 700;
          text-decoration: underline;
        }
        .order-summary {
          display: grid;
          gap: 0;
          margin-top: 24px;
          border: 1px solid #eee;
          border-radius: 12px;
          text-align: left;
        }
        .order-summary > div {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          padding: 13px 16px;
          border-bottom: 1px solid #eee;
        }
        .order-summary > div:last-child {
          border-bottom: 0;
        }
        .order-summary span {
          color: #777;
        }
        .order-summary strong {
          color: #202020;
        }
        .order-summary-status {
          text-transform: capitalize;
        }
        .order-summary .order-summary-items {
          display: block;
        }
        .order-summary-items ul {
          margin: 8px 0 0;
          padding-left: 20px;
          color: #333;
        }
        .order-confirmation-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 26px;
        }
        .order-confirmation-text-link {
          padding: 8px 10px;
          color: #e64103;
          font-weight: 600;
          text-decoration: none;
        }
        @media (max-width: 600px) {
          .order-summary > div {
            align-items: flex-start;
            flex-direction: column;
            gap: 5px;
          }
        }
      `}</style>
    </section>
  );
}
