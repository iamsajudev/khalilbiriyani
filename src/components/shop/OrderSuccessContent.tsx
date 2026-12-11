"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { formatPrice } from "./products";

type OrderDetails = {
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  total?: number;
  items?: Array<{
    id?: number | string;
    name?: string;
    product_name?: string;
    quantity?: number;
    total_minor?: number;
    price_minor?: number;
  }>;
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

export default function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "";
  const [order, setOrder] = useState<OrderDetails>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(orderNumber));

  useEffect(() => {
    if (!orderNumber) return;
    let cancelled = false;
    void apiRequest<unknown>(`guest/orders/${encodeURIComponent(orderNumber)}`)
      .then((payload) => {
        if (cancelled) return;
        const data = object(unwrapData<unknown>(payload));
        setOrder(object(data.order ?? data) as OrderDetails);
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof ApiError
              ? apiError.message
              : "Order details are temporarily unavailable.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [orderNumber]);

  return (
    <section className="section-padding">
      <div className="container">
        <div className="checkout-single boxshado-single">
          <h1>Thank you for your order</h1>
          <p role="status">
            {orderNumber
              ? `Your order ${orderNumber} was submitted successfully.`
              : "Your order was submitted successfully."}
          </p>
          {loading && <p>Loading order details...</p>}
          {error && <p role="alert">{error}</p>}
          {order && (
            <>
              {order.status && <p>Order status: {order.status}</p>}
              {Array.isArray(order.items) && order.items.length > 0 && (
                <ul>
                  {order.items.map((item, index) => (
                    <li key={item.id ?? index}>
                      {item.product_name ?? item.name ?? "Product"}
                      {item.quantity ? ` × ${item.quantity}` : ""}
                    </li>
                  ))}
                </ul>
              )}
              {typeof order.total_minor === "number" && (
                <p>
                  Total:{" "}
                  <strong>
                    {formatPrice(order.total_minor / 100, order.currency_code ?? "BDT")}
                  </strong>
                </p>
              )}
            </>
          )}
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link href="/shop" className="theme-btn">
              Continue shopping
            </Link>
            <Link href="/order-tracking" className="theme-btn alt-color radius-xs">
              Track order
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
