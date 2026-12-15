"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";

export default function AccountDetailsContent() {
  const user = useAuthStore((state) => state.user);

  // Name theke initials ber kora (Avatar er jonno)
  const initials = user?.name
    ? user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")
    : "U";

  return (
    <div className="account-details-wrapper">

      {/* Header Section */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3 bg-white p-4 rounded-4 shadow-sm border">
        <div>
          <h1 className="h3 fw-bold mb-2 text-dark">Account Details</h1>
          <p className="text-muted mb-0 small">Your customer profile used for orders and account access.</p>
        </div>
        <button type="button" className="btn fw-bold px-4 py-2 rounded-3 shadow-sm custom-hover-btn text-dark" style={{ backgroundColor: "#FFC222" }}>
          <i className="fas fa-user-edit me-2"></i> Edit Profile
        </button>
      </div>

      {user ? (
        <div className="row g-4">

          {/* Left Column: Avatar Card */}
          <div className="col-12 col-md-4 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 text-center py-4">
              <div className="card-body">
                <div className="mx-auto mb-3 d-flex align-items-center justify-content-center text-white fw-bold rounded-circle shadow-sm"
                  style={{ width: "90px", height: "90px", fontSize: "2rem", backgroundColor: "#e64103" }}>
                  {initials}
                </div>
                <h5 className="fw-bold mb-1 text-dark">{user.name}</h5>
                <p className="text-muted small mb-0">{user.email}</p>
                <div className="mt-3">
                  <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                    <i className="fas fa-check-circle me-1"></i> Verified Customer
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Details List */}
          <div className="col-12 col-md-8 col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-header bg-white p-4 border-bottom">
                <h2 className="h5 fw-bold mb-0">Personal Information</h2>
              </div>
              <div className="card-body p-0">
                <ul className="list-group list-group-flush">

                  {/* Name Row */}
                  <li className="list-group-item d-flex align-items-center p-4 border-bottom">
                    <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" style={{ width: "45px", height: "45px", backgroundColor: "#e0e7ff" }}>
                      <i className="fas fa-user fs-5"></i>
                    </div>
                    <div className="w-100">
                      <small className="text-muted d-block mb-1 text-uppercase fw-semibold" style={{ letterSpacing: "0.5px", fontSize: "11px" }}>Full Name</small>
                      <span className="fw-medium text-dark">{user.name}</span>
                    </div>
                  </li>

                  {/* Email Row */}
                  <li className="list-group-item d-flex align-items-center p-4 border-bottom">
                    <div className="bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" style={{ width: "45px", height: "45px", backgroundColor: "#dcfce7" }}>
                      <i className="fas fa-envelope fs-5"></i>
                    </div>
                    <div className="w-100">
                      <small className="text-muted d-block mb-1 text-uppercase fw-semibold" style={{ letterSpacing: "0.5px", fontSize: "11px" }}>Email Address</small>
                      <span className="fw-medium text-dark">{user.email}</span>
                    </div>
                  </li>

                  {/* Customer ID Row */}
                  <li className="list-group-item d-flex align-items-center p-4">
                    <div className="bg-warning-subtle text-warning rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" style={{ width: "45px", height: "45px", backgroundColor: "#fef3c7" }}>
                      <i className="fas fa-id-badge fs-5"></i>
                    </div>
                    <div className="w-100">
                      <small className="text-muted d-block mb-1 text-uppercase fw-semibold" style={{ letterSpacing: "0.5px", fontSize: "11px" }}>Customer ID</small>
                      <span className="fw-medium text-dark">#{user.id}</span>
                    </div>
                  </li>

                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Not Signed In State */
        <div className="card border-0 shadow-sm rounded-4 text-center p-5">
          <div className="mb-3 text-muted">
            <i className="fas fa-user-lock fs-1 opacity-50"></i>
          </div>
          <h4 className="fw-bold">You are not signed in</h4>
          <p className="text-muted mb-4">Please sign in to view your account details.</p>
          <Link href="/sign-in" className="btn fw-bold px-4 py-2 rounded-3 text-dark mx-auto" style={{ backgroundColor: "#FFC222", width: "fit-content" }}>
            Sign In Now
          </Link>
        </div>
      )}

      {/* Custom Hover CSS */}
      <style jsx>{`
        .custom-hover-btn {
          transition: all 0.3s ease;
        }
        .custom-hover-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 194, 34, 0.4) !important;
        }
        .list-group-item {
          transition: background-color 0.2s ease;
        }
        .list-group-item:hover {
          background-color: #f8f9fa;
        }
      `}</style>
    </div>
  );
}