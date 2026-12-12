"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { formatPrice } from "./products";
import CustomerAccountShell from "@/components/account/CustomerAccountShell";

type Order = Record<string, unknown> & {
  id?: number | string;
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  created_at?: string;
  items?: Array<Record<string, unknown>>;
};

type FilterTab = "all" | "active" | "completed" | "cancelled";

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function ordersFrom(payload: unknown): Order[] {
  let data: unknown = unwrapData<unknown>(payload);
  for (let depth = 0; depth < 3; depth += 1) {
    if (Array.isArray(data)) return data.map((row) => object(row) as Order);
    const record = object(data);
    const rows = record.orders ?? record.results ?? record.data;
    if (Array.isArray(rows)) return rows.map((row) => object(row) as Order);
    data = rows;
  }
  return [];
}

function formatOrderDate(dateString?: string): string {
  if (!dateString) return "";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function statusCategory(status?: string): Exclude<FilterTab, "all"> {
  const s = (status ?? "").toLowerCase();
  if (s === "completed" || s === "delivered") return "completed";
  if (s === "cancelled" || s === "canceled" || s === "failed" || s === "refunded") {
    return "cancelled";
  }
  return "active";
}

function statusBadgeStyle(status?: string): {
  className: string;
  icon: string;
} {
  const cat = statusCategory(status);
  if (cat === "completed") {
    return {
      className: "bg-success-subtle text-success border border-success-subtle",
      icon: "fa-circle-check",
    };
  }
  if (cat === "cancelled") {
    return {
      className: "bg-danger-subtle text-danger border border-danger-subtle",
      icon: "fa-circle-xmark",
    };
  }
  return {
    className: "bg-warning-subtle text-dark border border-warning-subtle",
    icon: "fa-clock",
  };
}

export default function MyOrdersContent() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order>();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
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

  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") return orders;
    return orders.filter((order) => statusCategory(order.status) === activeFilter);
  }, [orders, activeFilter]);

  const counts = useMemo(() => {
    return orders.reduce<Record<FilterTab, number>>(
      (acc, order) => {
        acc.all += 1;
        acc[statusCategory(order.status)] += 1;
        return acc;
      },
      { all: 0, active: 0, completed: 0, cancelled: 0 },
    );
  }, [orders]);

  const openOrder = async (order: Order) => {
    const id = String(order.id ?? order.order_number ?? order.number ?? "");
    setBusyOrder(id);
    setError("");
    try {
      const payload = await apiRequest<unknown>(
        `orders/${encodeURIComponent(id)}`,
      );
      const data = object(unwrapData<unknown>(payload));
      setSelectedOrder(object(data.order ?? data) as Order);
    } catch (apiError) {
      setError(
        apiError instanceof Error ? apiError.message : "Could not load order.",
      );
    } finally {
      setBusyOrder("");
    }
  };

  const cancelOrder = async (order: Order) => {
    const id = String(order.id ?? order.order_number ?? order.number ?? "");
    if (
      !id ||
      !window.confirm(
        `Cancel order #${order.order_number ?? order.number ?? id}?`,
      )
    ) {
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
      setError(
        apiError instanceof Error
          ? apiError.message
          : "Could not cancel order.",
      );
    } finally {
      setBusyOrder("");
    }
  };

  const filterTabs: Array<{ key: FilterTab; label: string; count: number }> = [
    { key: "all", label: "All Orders", count: counts.all },
    { key: "active", label: "In Progress", count: counts.active },
    { key: "completed", label: "Completed", count: counts.completed },
    { key: "cancelled", label: "Cancelled", count: counts.cancelled },
  ];

  return (
    <CustomerAccountShell>
      <div className="my-orders-wrapper pb-4">
        {/* Top Header Card */}
        <div className="orders-header-card bg-white rounded-4 p-4 mb-4 border">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <div>
              <span
                className="d-inline-block text-uppercase fw-bold mb-1"
                style={{
                  fontSize: "0.72rem",
                  letterSpacing: "0.08em",
                  color: "#e64103",
                }}
              >
                Order History
              </span>
              <h1 className="h3 fw-bold text-dark mb-1">My Orders</h1>
              <p className="text-muted small mb-0">
                View order details, download invoices, or manage active orders
              </p>
            </div>

            <Link
              href="/shop"
              className="btn fw-bold px-4 py-2 rounded-pill"
              style={{
                backgroundColor: "#e64103",
                color: "#ffffff",
                fontSize: "0.9rem",
              }}
            >
              <i className="fa-solid fa-plus me-2" aria-hidden="true" />
              New Order
            </Link>
          </div>

          {/* Filter Pills */}
          {!loading && orders.length > 0 && (
            <div className="d-flex flex-wrap gap-2 pt-3 border-top">
              {filterTabs.map((tab) => {
                const isSelected = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveFilter(tab.key)}
                    className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-2 ${isSelected ? "text-white" : "btn-light text-secondary border"
                      }`}
                    style={
                      isSelected
                        ? {
                          backgroundColor: "#171717",
                          borderColor: "#171717",
                        }
                        : undefined
                    }
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`badge rounded-pill ${isSelected
                        ? "bg-warning text-dark"
                        : "bg-secondary-subtle text-dark"
                        }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Alerts */}
        {error && (
          <div
            className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2 rounded-4 border-0 shadow-sm mb-4"
            role="alert"
          >
            <div className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
              <span>{error}</span>
            </div>
            {error === "Sign in to view your orders." && (
              <Link
                href="/sign-in"
                className="btn btn-sm btn-danger fw-semibold px-3 rounded-pill"
              >
                Sign in
              </Link>
            )}
          </div>
        )}

        {message && (
          <div
            className="alert alert-success d-flex align-items-center gap-2 rounded-4 border-0 shadow-sm mb-4"
            role="status"
          >
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            <span>{message}</span>
          </div>
        )}

        {/* Selected Order Details Drawer / Card */}
        {selectedOrder && (
          <section className="order-details-card bg-white rounded-4 p-4 mb-4 border">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-3 mb-3 border-bottom">
              <div>
                <span
                  className="badge rounded-pill mb-2 px-3 py-1 fw-semibold"
                  style={{ backgroundColor: "#fff1eb", color: "#e64103" }}
                >
                  Order Summary
                </span>
                <h2 className="h5 fw-bold text-dark mb-0">
                  Order #
                  {String(
                    selectedOrder.order_number ??
                    selectedOrder.number ??
                    selectedOrder.id ??
                    "",
                  )}
                </h2>
              </div>

              <div className="d-flex align-items-center gap-2">
                <Link
                  href={`/my-account/invoice?order=${encodeURIComponent(
                    String(
                      selectedOrder.id ?? selectedOrder.order_number ?? "",
                    ),
                  )}`}
                  className="btn btn-sm fw-semibold rounded-pill px-3 py-2"
                  style={{ backgroundColor: "#FFC222", color: "#171717" }}
                >
                  <i className="fa-solid fa-file-invoice me-1" aria-hidden="true" />
                  Open Invoice
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(undefined)}
                  className="btn btn-sm btn-light border rounded-pill px-3 py-2 fw-semibold"
                >
                  <i className="fa-solid fa-xmark me-1" aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-sm-4">
                <div className="p-3 rounded-3 bg-light">
                  <span className="text-muted small d-block mb-1">Status</span>
                  <strong className="text-dark">
                    {String(selectedOrder.status ?? "Processing")}
                  </strong>
                </div>
              </div>
              <div className="col-sm-4">
                <div className="p-3 rounded-3 bg-light">
                  <span className="text-muted small d-block mb-1">Total Amount</span>
                  <strong className="text-dark">
                    {typeof selectedOrder.total_minor === "number"
                      ? formatPrice(
                        selectedOrder.total_minor / 100,
                        String(selectedOrder.currency_code ?? "BDT"),
                      )
                      : "—"}
                  </strong>
                </div>
              </div>
              <div className="col-sm-4">
                <div className="p-3 rounded-3 bg-light">
                  <span className="text-muted small d-block mb-1">Order Date</span>
                  <strong className="text-dark">
                    {formatOrderDate(String(selectedOrder.created_at ?? "")) ||
                      "Recent"}
                  </strong>
                </div>
              </div>
            </div>

            {Array.isArray(selectedOrder.items) &&
              selectedOrder.items.length > 0 && (
                <div>
                  <h3 className="h6 fw-bold text-dark mb-2">Ordered Items</h3>
                  <div className="list-group list-group-flush rounded-3 border">
                    {selectedOrder.items.map((item, index) => (
                      <div
                        key={String(item.id ?? index)}
                        className="list-group-item d-flex align-items-center justify-content-between py-3 px-3"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <span
                            className="rounded-2 d-inline-flex align-items-center justify-content-center fw-bold small"
                            style={{
                              width: "32px",
                              height: "32px",
                              backgroundColor: "#fff5f0",
                              color: "#e64103",
                            }}
                          >
                            {item.quantity ? `${String(item.quantity)}×` : "1×"}
                          </span>
                          <span className="fw-medium text-dark">
                            {String(
                              item.product_name ?? item.name ?? "Product",
                            )}
                          </span>
                        </div>
                        {typeof item.total_minor === "number" && (
                          <span className="fw-semibold text-dark">
                            {formatPrice(
                              item.total_minor / 100,
                              String(selectedOrder.currency_code ?? "BDT"),
                            )}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </section>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-4 p-5 text-center border">
            <div
              className="spinner-border mb-3"
              style={{ color: "#e64103" }}
              role="status"
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mb-0">Loading your orders...</p>
          </div>
        ) : !error && orders.length === 0 ? (
          <div className="bg-white rounded-4 p-5 text-center border">
            <div
              className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "68px",
                height: "68px",
                backgroundColor: "#fff5f0",
                color: "#e64103",
              }}
            >
              <i className="fa-solid fa-bag-shopping fs-3" aria-hidden="true" />
            </div>
            <h2 className="h5 fw-bold text-dark">You have no orders yet</h2>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "380px" }}>
              Explore our authentic Kacchi Biriyani, Morog Polao, Beef Tehari,
              and Family Platters to place your first order.
            </p>
            <Link
              href="/shop"
              className="btn fw-bold px-4 py-2 rounded-pill"
              style={{ backgroundColor: "#e64103", color: "#ffffff" }}
            >
              Browse Menu
            </Link>
          </div>
        ) : !error && filteredOrders.length === 0 ? (
          <div className="bg-white rounded-4 p-4 text-center border">
            <p className="text-muted mb-2">No orders match this filter.</p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="btn btn-sm btn-outline-dark rounded-pill px-3"
            >
              Show All Orders
            </button>
          </div>
        ) : (
          <div className="d-grid gap-3">
            {filteredOrders.map((order, index) => {
              const id = String(
                order.id ?? order.order_number ?? order.number ?? index,
              );
              const reference = String(
                order.order_number ?? order.number ?? id,
              );
              const badge = statusBadgeStyle(order.status);
              const cat = statusCategory(order.status);
              const canCancel = cat === "active";
              const formattedDate = formatOrderDate(order.created_at);

              return (
                <article
                  className="order-item-card bg-white rounded-4 p-4 border"
                  key={id}
                >
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-3 mb-3 border-bottom">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                          width: "46px",
                          height: "46px",
                          backgroundColor: "#fff5f0",
                          color: "#e64103",
                        }}
                      >
                        <i className="fa-solid fa-box fs-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <h2 className="h6 fw-bold text-dark mb-0">
                            Order #{reference}
                          </h2>
                          <span
                            className={`badge rounded-pill fw-semibold px-3 py-1 ${badge.className}`}
                          >
                            <i
                              className={`fa-solid ${badge.icon} me-1`}
                              aria-hidden="true"
                            />
                            {String(order.status ?? "Processing")}
                          </span>
                        </div>
                        {formattedDate && (
                          <span className="text-muted small">
                            Placed on {formattedDate}
                          </span>
                        )}
                      </div>
                    </div>

                    {typeof order.total_minor === "number" && (
                      <div className="text-sm-end">
                        <span className="text-muted small d-block">
                          Order Total
                        </span>
                        <strong className="h5 fw-bold text-dark mb-0">
                          {formatPrice(
                            order.total_minor / 100,
                            String(order.currency_code ?? "BDT"),
                          )}
                        </strong>
                      </div>
                    )}
                  </div>

                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-sm fw-semibold rounded-pill px-3 py-2"
                        style={{
                          backgroundColor: "#171717",
                          color: "#ffffff",
                        }}
                        disabled={busyOrder === id}
                        onClick={() => void openOrder(order)}
                      >
                        <i
                          className="fa-solid fa-eye me-1"
                          aria-hidden="true"
                        />
                        {busyOrder === id ? "Loading..." : "View Details"}
                      </button>

                      <Link
                        href={`/my-account/invoice?order=${encodeURIComponent(
                          String(order.id ?? reference),
                        )}`}
                        className="btn btn-sm btn-light border fw-semibold rounded-pill px-3 py-2 text-dark"
                      >
                        <i
                          className="fa-solid fa-file-invoice me-1"
                          aria-hidden="true"
                        />
                        View Invoice
                      </Link>
                    </div>

                    {canCancel && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger fw-semibold rounded-pill px-3 py-2"
                        disabled={busyOrder === id}
                        onClick={() => void cancelOrder(order)}
                      >
                        <i
                          className="fa-solid fa-ban me-1"
                          aria-hidden="true"
                        />
                        Cancel Order
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <style jsx>{`
        .orders-header-card,
        .order-item-card,
        .order-details-card {
          border-color: rgba(0, 0, 0, 0.06) !important;
          box-shadow: 0 8px 24px rgba(20, 20, 20, 0.04);
          transition: all 0.22s ease;
        }

        .order-item-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(20, 20, 20, 0.07);
          border-color: rgba(230, 65, 3, 0.2) !important;
        }

        .order-details-card {
          border-color: rgba(230, 65, 3, 0.25) !important;
          box-shadow: 0 14px 32px rgba(230, 65, 3, 0.08);
        }
      `}</style>
    </CustomerAccountShell>
  );
}