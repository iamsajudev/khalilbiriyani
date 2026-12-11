"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { formatPrice } from "./products";

type Order = Record<string, unknown> & {
  id?: number | string;
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  items?: Array<Record<string, unknown>>;
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function ordersFrom(payload: unknown): Order[] {
  const data = unwrapData<unknown>(payload);
  const rows = Array.isArray(data)
    ? data
    : Array.isArray(object(data).data)
      ? (object(data).data as unknown[])
      : [];
  return rows.map((row) => object(row) as Order);
}

export default function MyOrdersContent() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyOrder, setBusyOrder] = useState("");

  const loadOrders = useCallback(async () => {
    setError("");
    const payload = await apiRequest<unknown>("orders");
    setOrders(ordersFrom(payload));
  }, []);

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("orders")
      .then((payload) => {
        if (!cancelled) setOrders(ordersFrom(payload));
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof ApiError && apiError.status === 401
              ? "Sign in to view your orders."
              : apiError instanceof Error
                ? apiError.message
                : "Could not load orders.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const openOrder = async (order: Order) => {
    const id = String(order.id ?? order.order_number ?? order.number ?? "");
    setBusyOrder(id);
    setError("");
    try {
      const payload = await apiRequest<unknown>(`orders/${encodeURIComponent(id)}`);
      const data = object(unwrapData<unknown>(payload));
      setSelectedOrder(object(data.order ?? data) as Order);
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "Could not load order.");
    } finally {
      setBusyOrder("");
    }
  };

  const cancelOrder = async (order: Order) => {
    const id = String(order.id ?? order.order_number ?? order.number ?? "");
    if (!id || !window.confirm(`Cancel order ${order.order_number ?? order.number ?? id}?`)) {
      return;
    }
    setBusyOrder(id);
    setError("");
    setMessage("");
    try {
      await apiRequest<unknown>(`orders/${encodeURIComponent(id)}/cancel`, {
        method: "POST",
        body: JSON.stringify({}),
      });
      setMessage("Order cancellation request completed.");
      await loadOrders();
      if (String(selectedOrder?.id ?? "") === id) setSelectedOrder(undefined);
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "Could not cancel order.");
    } finally {
      setBusyOrder("");
    }
  };

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="mb-4">My orders</h1>
        {loading && <p>Loading orders...</p>}
        {error && (
          <div role="alert">
            <p>{error}</p>
            {error === "Sign in to view your orders." && (
              <Link href="/sign-in" className="theme-btn">Sign in</Link>
            )}
          </div>
        )}
        {message && <p role="status">{message}</p>}
        {!loading && !error && orders.length === 0 && (
          <p>You have no orders yet.</p>
        )}
        <div className="d-grid gap-3">
          {orders.map((order, index) => {
            const id = String(order.id ?? order.order_number ?? order.number ?? index);
            const reference = String(order.order_number ?? order.number ?? id);
            return (
              <article className="checkout-single boxshado-single" key={id}>
                <h2>Order {reference}</h2>
                <p>Status: {String(order.status ?? "—")}</p>
                {typeof order.total_minor === "number" && (
                  <p>
                    Total:{" "}
                    {formatPrice(
                      order.total_minor / 100,
                      String(order.currency_code ?? "BDT"),
                    )}
                  </p>
                )}
                <div className="d-flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="theme-btn"
                    disabled={busyOrder === id}
                    onClick={() => void openOrder(order)}
                  >
                    {busyOrder === id ? "Loading..." : "View details"}
                  </button>
                  <button
                    type="button"
                    className="theme-btn alt-color radius-xs"
                    disabled={busyOrder === id}
                    onClick={() => void cancelOrder(order)}
                  >
                    Cancel order
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {selectedOrder && (
          <section className="checkout-single boxshado-single mt-4">
            <h2>Order details</h2>
            <p>Order {String(selectedOrder.order_number ?? selectedOrder.number ?? selectedOrder.id ?? "")}</p>
            <p>Status: {String(selectedOrder.status ?? "—")}</p>
            {Array.isArray(selectedOrder.items) && (
              <ul>
                {selectedOrder.items.map((item, index) => (
                  <li key={String(item.id ?? index)}>
                    {String(item.product_name ?? item.name ?? "Product")}
                    {item.quantity ? ` × ${String(item.quantity)}` : ""}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </section>
  );
}
