"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { formatPrice } from "@/components/shop/products";

type Order = {
  id?: number | string;
  order_number?: string;
  number?: string;
  status?: string;
  currency_code?: string;
  total_minor?: number;
  created_at?: string;
};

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
    if (Array.isArray(rows)) {
      return rows.map((row) => object(row) as Order);
    }
    data = rows;
  }
  return [];
}

function invoiceHref(order: Order) {
  const id = order.id ?? order.order_number ?? order.number;
  return `/my-account/invoice?order=${encodeURIComponent(String(id ?? ""))}`;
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

function statusBadgeClass(status?: string): string {
  switch (status?.toLowerCase()) {
    case "completed":
    case "delivered":
      return "bg-success-subtle text-success border border-success-subtle";
    case "cancelled":
    case "canceled":
    case "failed":
      return "bg-danger-subtle text-danger border border-danger-subtle";
    default:
      return "bg-warning-subtle text-dark border border-warning-subtle";
  }
}

export default function DashboardContent() {
  const user = useAuthStore((state) => state.user);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("orders")
      .then((payload) => {
        if (!cancelled) setOrders(ordersFrom(payload));
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;
        setError(
          requestError instanceof ApiError && requestError.status === 401
            ? "Sign in to see your account activity."
            : requestError instanceof Error
              ? requestError.message
              : "Could not load your account activity.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalSpentMinor = orders.reduce(
    (total, order) =>
      total + (typeof order.total_minor === "number" ? order.total_minor : 0),
    0,
  );

  const firstName = user?.name?.trim().split(/\s+/)[0] || "Guest";
  const latestOrderStatus = orders[0]?.status || "No orders yet";

  return (
    <div className="customer-dashboard-wrapper pb-4">
      {/* Welcome Banner */}
      <div className="dashboard-banner position-relative overflow-hidden mb-4">
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ pointerEvents: "none" }}
          aria-hidden="true"
        >
          <div
            className="position-absolute rounded-circle"
            style={{
              width: "380px",
              height: "380px",
              background:
                "radial-gradient(circle, rgba(255,194,34,0.18) 0%, rgba(255,194,34,0) 70%)",
              top: "-140px",
              right: "-80px",
            }}
          />
          <div
            className="position-absolute rounded-circle"
            style={{
              width: "320px",
              height: "320px",
              background:
                "radial-gradient(circle, rgba(230,65,3,0.2) 0%, rgba(230,65,3,0) 70%)",
              bottom: "-120px",
              left: "-60px",
            }}
          />
        </div>

        <div className="row align-items-center position-relative g-4" style={{ zIndex: 1 }}>
          <div className="col-lg-8">
            <span
              className="badge mb-3 px-3 py-2 text-dark fw-bold rounded-pill"
              style={{
                backgroundColor: "#FFC222",
                fontSize: "0.75rem",
                letterSpacing: "0.06em",
              }}
            >
              <i className="fa-solid fa-crown me-2" aria-hidden="true" />
              KHALIL BIRYANI HOUSE • MY ACCOUNT
            </span>
            <h1 className="h2 h1-md fw-bold mb-2 text-white">
              Welcome back, {firstName}!
            </h1>
            <p
              className="mb-0 text-light"
              style={{ opacity: 0.78, maxWidth: "580px", lineHeight: 1.65 }}
            >
              Track your recent biriyani &amp; platter orders, manage saved
              delivery addresses, update profile details, and view invoices in one
              place.
            </p>
          </div>

          <div className="col-lg-4 text-lg-end">
            <div className="d-flex flex-wrap gap-2 justify-content-lg-end">
              <Link
                href="/shop"
                className="btn fw-bold px-4 py-3 rounded-pill custom-hover-btn"
                style={{
                  backgroundColor: "#FFC222",
                  color: "#181818",
                  border: "none",
                }}
              >
                <i className="fa-solid fa-utensils me-2" aria-hidden="true" />
                Order Now
              </Link>
              <Link
                href="/my-account/addresses"
                className="btn btn-outline-light fw-semibold px-3 py-3 rounded-pill"
              >
                Addresses
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2 rounded-4 border-0 shadow-sm mb-4"
          role="alert"
        >
          <div className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {error === "Sign in to see your account activity." && (
            <Link
              href="/sign-in"
              className="btn btn-sm btn-danger fw-semibold px-3 rounded-pill"
            >
              Sign in
            </Link>
          )}
        </div>
      )}

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 rounded-4 stat-card bg-white">
            <div className="card-body p-4 d-flex align-items-center gap-3">
              <div
                className="stat-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "54px",
                  height: "54px",
                  backgroundColor: "#fff1eb",
                  color: "#e64103",
                }}
              >
                <i className="fa-solid fa-bag-shopping fs-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-muted small mb-1 fw-medium">Total Orders</p>
                <h2 className="h3 mb-0 fw-bold text-dark">
                  {loading ? "—" : orders.length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 rounded-4 stat-card bg-white">
            <div className="card-body p-4 d-flex align-items-center gap-3">
              <div
                className="stat-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "54px",
                  height: "54px",
                  backgroundColor: "#e8f8ef",
                  color: "#15803d",
                }}
              >
                <i className="fa-solid fa-wallet fs-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-muted small mb-1 fw-medium">Amount Spent</p>
                <h2 className="h3 mb-0 fw-bold text-dark text-truncate">
                  {loading
                    ? "—"
                    : formatPrice(
                      totalSpentMinor / 100,
                      orders[0]?.currency_code ?? "BDT",
                    )}
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 rounded-4 stat-card bg-white">
            <div className="card-body p-4 d-flex align-items-center gap-3">
              <div
                className="stat-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "54px",
                  height: "54px",
                  backgroundColor: "#fff7df",
                  color: "#b85d00",
                }}
              >
                <i className="fa-solid fa-truck-fast fs-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-muted small mb-1 fw-medium">Latest Order</p>
                <h2 className="h4 mb-0 fw-bold text-dark text-truncate">
                  {loading ? "—" : latestOrderStatus}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table Card */}
      <div className="card border-0 rounded-4 overflow-hidden bg-white recent-orders-card">
        <div className="card-header bg-white px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
          <div>
            <h2 className="h5 fw-bold mb-0 text-dark">Recent Orders</h2>
            <span className="text-muted small">
              Your latest orders and downloadable invoices
            </span>
          </div>
          <Link
            href="/my-orders"
            className="text-decoration-none fw-semibold small d-inline-flex align-items-center gap-1"
            style={{ color: "#e64103" }}
          >
            <span>View all</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <div className="card-body p-0">
          {loading ? (
            <div className="p-5 text-center text-muted">
              <div
                className="spinner-border mb-3"
                style={{ color: "#e64103" }}
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mb-0">Loading your recent orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-5 text-center">
              <div
                className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "64px",
                  height: "64px",
                  backgroundColor: "#fff5f0",
                  color: "#e64103",
                }}
              >
                <i className="fa-solid fa-receipt fs-3" aria-hidden="true" />
              </div>
              <h3 className="h5 fw-bold text-dark">No orders yet</h3>
              <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "380px" }}>
                Hungry for authentic Kacchi, Morog Polao, or Beef Tehari? Place
                your first order and track it here.
              </p>
              <Link
                href="/shop"
                className="btn fw-bold px-4 py-2 rounded-pill"
                style={{ backgroundColor: "#e64103", color: "#ffffff" }}
              >
                Explore the Menu
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light text-muted small text-uppercase">
                  <tr>
                    <th className="ps-4 py-3 fw-semibold border-0">Order ID</th>
                    <th className="py-3 fw-semibold border-0">Date</th>
                    <th className="py-3 fw-semibold border-0">Status</th>
                    <th className="py-3 fw-semibold border-0">Amount</th>
                    <th className="py-3 pe-4 text-end fw-semibold border-0">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((order, index) => {
                    const reference =
                      order.order_number ??
                      order.number ??
                      String(order.id ?? index + 1);
                    const formattedDate = formatOrderDate(order.created_at);

                    return (
                      <tr key={String(order.id ?? reference)}>
                        <td className="ps-4 py-3">
                          <span className="fw-bold text-dark">#{reference}</span>
                        </td>
                        <td className="py-3 text-muted small">
                          {formattedDate || "—"}
                        </td>
                        <td className="py-3">
                          <span
                            className={`badge rounded-pill fw-semibold px-3 py-2 ${statusBadgeClass(
                              order.status,
                            )}`}
                          >
                            {order.status ?? "Processing"}
                          </span>
                        </td>
                        <td className="py-3 fw-semibold text-dark">
                          {typeof order.total_minor === "number"
                            ? formatPrice(
                              order.total_minor / 100,
                              order.currency_code ?? "BDT",
                            )
                            : "—"}
                        </td>
                        <td className="py-3 pe-4 text-end">
                          <Link
                            href={invoiceHref(order)}
                            className="btn btn-sm btn-light border fw-semibold rounded-pill px-3"
                          >
                            Invoice
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .dashboard-banner {
          background: linear-gradient(135deg, #171717 0%, #262220 55%, #141414 100%);
          border-radius: 22px;
          padding: 40px;
          color: #ffffff;
          box-shadow: 0 16px 36px rgba(18, 18, 18, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .custom-hover-btn {
          transition: all 0.25s ease;
        }

        .custom-hover-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(255, 194, 34, 0.35);
        }

        .stat-card,
        .recent-orders-card {
          box-shadow: 0 8px 24px rgba(20, 20, 20, 0.04);
          border: 1px solid rgba(0, 0, 0, 0.05) !important;
          transition: all 0.25s ease;
        }

        .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(20, 20, 20, 0.07);
        }

        .table > :not(caption) > * > * {
          padding-top: 0.9rem;
          padding-bottom: 0.9rem;
        }

        @media (max-width: 767.98px) {
          .dashboard-banner {
            padding: 28px 20px;
            border-radius: 18px;
          }
        }
      `}</style>
    </div>
  );
}