"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";

type CustomerAddress = Record<string, unknown> & {
  id?: number | string;
  name?: string;
  recipient_name?: string;
  address_line_1?: string;
  address_line_2?: string;
  line1?: string;
  line2?: string;
  city?: string;
  region?: string;
  country_code?: string;
  postal_code?: string;
  phone?: string;
  is_default?: boolean;
};

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function addressesFrom(payload: unknown): CustomerAddress[] {
  let data: unknown = unwrapData<unknown>(payload);
  for (let depth = 0; depth < 3; depth += 1) {
    if (Array.isArray(data)) return data.map((row) => object(row) as CustomerAddress);
    const record = object(data);
    const rows = record.addresses ?? record.results ?? record.data;
    if (Array.isArray(rows)) return rows.map((row) => object(row) as CustomerAddress);
    data = rows;
  }
  return [];
}

export default function AddressesContent() {
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("account/addresses")
      .then((payload) => {
        if (!cancelled) setAddresses(addressesFrom(payload));
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;
        setError(
          requestError instanceof ApiError && requestError.status === 401
            ? "Sign in to view your saved addresses."
            : requestError instanceof Error
              ? requestError.message
              : "Could not load your saved addresses.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="addresses-wrapper">

      {/* Header Section */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3 bg-white p-4 rounded-4 shadow-sm border">
        <div>
          <h1 className="h3 fw-bold mb-2 text-dark">Saved Addresses</h1>
          <p className="text-muted mb-0 small">Your delivery addresses saved to your customer account.</p>
        </div>
        <Link href="/checkout" className="btn fw-bold px-4 py-2 rounded-3 shadow-sm custom-hover-btn text-dark" style={{ backgroundColor: "#FFC222", whiteSpace: "nowrap" }}>
          + Add New Address
        </Link>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="p-5 text-center text-muted bg-white rounded-4 shadow-sm border">
          <div className="spinner-border text-warning mb-3" role="status"></div>
          <p className="mb-0">Loading your saved addresses...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center justify-content-between rounded-4 shadow-sm mb-4" role="alert">
          <div className="d-flex align-items-center gap-2">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
          {error === "Sign in to view your saved addresses." && (
            <Link href="/sign-in" className="btn btn-sm btn-outline-danger fw-bold px-3 rounded-2">Sign in</Link>
          )}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && addresses.length === 0 && (
        <div className="p-5 text-center bg-white rounded-4 shadow-sm border">
          <div className="mb-3 text-muted">
            <i className="fas fa-map-marker-alt fs-1 opacity-50"></i>
          </div>
          <h5 className="fw-bold text-dark">No saved addresses yet</h5>
          <p className="text-muted mb-4">Enter your delivery details at checkout to place your next order.</p>
          <Link href="/checkout" className="btn fw-bold px-4 py-2 rounded-3 text-dark custom-hover-btn" style={{ backgroundColor: "#FFC222" }}>
            Continue to Checkout
          </Link>
        </div>
      )}

      {/* Address List */}
      {!loading && addresses.length > 0 && (
        <div className="row g-4">
          {addresses.map((address, index) => {
            const addressLines = [
              address.address_line_1 ?? address.line1,
              address.address_line_2 ?? address.line2,
              [address.city, address.region, address.postal_code].filter(Boolean).join(", "),
              address.country_code,
            ].filter(Boolean);

            return (
              <div key={String(address.id ?? index)} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm rounded-4 address-card">
                  <div className="card-body p-4 d-flex flex-column">

                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-warning-subtle rounded-circle d-flex align-items-center justify-content-center" style={{ width: "48px", height: "48px", backgroundColor: "#fef3c7" }}>
                          <i className="fas fa-location-dot text-warning fs-5"></i>
                        </div>
                        <h5 className="fw-bold mb-0 text-dark text-truncate" style={{ maxWidth: "150px" }}>
                          {String(address.recipient_name ?? address.name ?? "Delivery Address")}
                        </h5>
                      </div>
                      {address.is_default && (
                        <span className="badge bg-success-subtle text-success rounded-pill px-2 py-1 small mt-1">
                          Default
                        </span>
                      )}
                    </div>

                    <div className="flex-grow-1 text-muted small mb-3">
                      {addressLines.map((line, lineIndex) => (
                        <p key={`${line}-${lineIndex}`} className="mb-1">
                          {String(line)}
                        </p>
                      ))}
                      {address.phone && (
                        <p className="mb-0 mt-2 d-flex align-items-center gap-2">
                          <i className="fas fa-phone fs-7 opacity-50"></i> {String(address.phone)}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-3 border-top">
                      <button type="button" className="btn btn-sm btn-light border w-100 fw-medium text-muted">
                        Edit Address
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Hover CSS */}
      <style jsx>{`
        .fs-7 { font-size: 0.85rem; }
        .custom-hover-btn {
          transition: all 0.3s ease;
        }
        .custom-hover-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 194, 34, 0.4) !important;
        }
        .address-card {
          transition: all 0.3s ease;
        }
        .address-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </div>
  );
}