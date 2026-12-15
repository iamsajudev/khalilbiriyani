import Link from "next/link";
import LocalTrackingAction from "./LocalTrackingAction";

type IconName =
  | "package"
  | "calendar"
  | "check"
  | "double-check"
  | "check-circle"
  | "arrow-right"
  | "truck"
  | "home"
  | "info"
  | "clock"
  | "pin"
  | "building"
  | "shield"
  | "star"
  | "message"
  | "phone"
  | "headset"
  | "help"
  | "report"
  | "download"
  | "document"
  | "share";

function TrackingIcon({
  name,
  color = "currentColor",
  width = 20,
}: {
  name: IconName;
  color?: string;
  width?: number;
}) {
  const strokeWidth = name === "check" || name === "double-check" ? 3 : 2;

  return (
    <svg
      width={width}
      height={width}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "package" && (
        <>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="m9 16 2 2 4-4" />
        </>
      )}
      {name === "check" && (
        <polyline points="20 6 9 17 4 12" />
      )}
      {name === "double-check" && (
        <>
          <polyline points="20 6 9 17 4 12" />
          <polyline points="20 12 9 23 4 18" />
        </>
      )}
      {name === "check-circle" && (
        <>
          <circle cx="12" cy="12" r="10" fill={color} stroke="none" />
          <path d="m7 12 3 3 7-7" stroke="#fff" />
        </>
      )}
      {name === "arrow-right" && (
        <path d="m9 18 6-6-6-6" />
      )}
      {name === "truck" && (
        <>
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </>
      )}
      {name === "home" && (
        <>
          <path d="M3 9 12 2l9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </>
      )}
      {name === "info" && (
        <>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </>
      )}
      {name === "pin" && (
        <>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </>
      )}
      {name === "building" && (
        <>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="9" y1="22" x2="9" y2="2" />
          <line x1="8" y1="6" x2="4" y2="6" />
          <line x1="8" y1="10" x2="4" y2="10" />
          <line x1="8" y1="14" x2="4" y2="14" />
          <line x1="8" y1="18" x2="4" y2="18" />
        </>
      )}
      {name === "shield" && (
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      )}
      {name === "star" && (
        <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      )}
      {name === "message" && (
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      )}
      {name === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      )}
      {name === "headset" && (
        <>
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </>
      )}
      {name === "help" && (
        <>
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </>
      )}
      {name === "report" && (
        <>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </>
      )}
      {name === "download" && (
        <>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </>
      )}
      {name === "document" && (
        <>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <text x="7" y="18" fill={color} stroke="none" fontSize="6" fontFamily="Arial" fontWeight="bold">PDF</text>
        </>
      )}
      {name === "share" && (
        <>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </>
      )}
    </svg>
  );
}

const journeySteps: Array<{
  label: string;
  time: string;
  status: string;
  icon: IconName;
}> = [
  { label: "Order Placed", time: "Mar 15, 10:35 AM", status: "completed", icon: "check" },
  { label: "Payment Confirmed", time: "Mar 15, 02:14 PM", status: "completed", icon: "check" },
  { label: "Packaging", time: "In Progress", status: "active", icon: "package" },
  { label: "Shipped", time: "Pending", status: "pending", icon: "truck" },
  { label: "Delivered", time: "Pending", status: "pending last", icon: "home" },
];

const activityLogs = [
  {
    title: "Quality Check Completed",
    time: "Mar 28, 2:30 PM",
    description:
      "All 500 units have been inspected and approved by our quality assurance team. Products meet all specified standards and requirements.",
    badges: ["Approved", "500 Unit"],
  },
  {
    title: "Production Completed",
    time: "Mar 27, 5:45 PM",
    description:
      "Manufacturing process finished successfully. All items produced according to specifications and moved to quality control department.",
    meta: [
      ["Production Manager :", "Sarah Chen"],
      ["Factory Location :", "Guangzhou, China"],
    ],
  },
  {
    title: "Production Update",
    time: "Mar 22, 11:20 AM",
    description:
      "Production is 75% complete. Estimated completion within 5 days. All materials are in stock and production is on schedule.",
    progress: true,
  },
  {
    title: "Production Started",
    time: "Mar 16, 9:00 AM",
    description:
      "The manufacturing process has officially begun. Raw materials have been allocated, and the production line is now fully set up for your order, ensuring timely delivery to meet your needs.",
  },
  {
    title: "Payment Confirmed",
    time: "Mar 15, 11:15 AM",
    description:
      "Payment of $12,450.00 received and verified. Order moved to production queue.",
    payment: true,
  },
  {
    title: "Order Placed",
    time: "Mar 15, 10:30 AM",
    description:
      "Order successfully placed and confirmed by supplier. Order details sent to your email.",
    last: true,
  },
];

const products = [
  { name: "Large Pizza", sku: "WH-BT-5000-BLK", image: "pizza-1.png" },
  { name: "Special Sushi", sku: "WH-BT-5000-DFL", image: "pizza-2.png" },
  { name: "BBQ", sku: "WH-BT-5000-BLK", image: "pizza-3.png" },
];

const recentOrders = [
  { name: "Pasta", image: "pizza-4.png", status: "delivered", date: "Mar 10, 2026" },
  { name: "Seafood", image: "pizza-5.png", status: "delivered", date: "Feb 28, 2026" },
  { name: "Salads", image: "pizza-6.png", status: "in-transit", date: "Apr 18, 2026" },
];

function OrderJourney() {
  return (
    <div className="order-journey-container">
      <div className="journey-card">
        <div className="journey-header">
          <h3>Order Journey</h3>
          <span className="last-update">Last updated: 2 hours ago</span>
        </div>
        <div className="timeline-stepper">
          {journeySteps.map((step) => (
            <div className={`step ${step.status}`} key={step.label}>
              <div className="icon-wrapper">
                <TrackingIcon name={step.icon} />
              </div>
              <div className="step-info">
                <p className="label">{step.label}</p>
                <p className="time">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="status-detail-box">
          <div className="info-icon">
            <TrackingIcon name="info" />
          </div>
          <div className="detail-content">
            <h4>Current Status: Packaging Phase</h4>
            <p>
              Your order has successfully passed our rigorous quality check!
              Our team is now carefully packaging your products to ensure they
              arrive in perfect condition. This process typically takes 1-2
              business days.
            </p>
            <div className="expected-time">
              <TrackingIcon name="clock" />
              <p>
                Expected to ship within : <strong>24-48 hours</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityLog() {
  return (
    <div className="activity-log-card">
      <h3 className="log-title">Detailed Activity Log</h3>
      <div className="log-timeline">
        {activityLogs.map((log) => (
          <div className={`log-item${log.last ? " last" : ""}`} key={log.title}>
            <div className="log-marker">
              <div className={`circle ${log.last ? "outline" : "filled"}`}>
                <TrackingIcon name="check" />
              </div>
              {!log.last && <div className="line" />}
            </div>
            <div className="log-content">
              <div className="log-header">
                <h4>{log.title}</h4>
                <span className="log-time">{log.time}</span>
              </div>
              <p>{log.description}</p>
              {log.badges && (
                <div className="badge-group">
                  {log.badges.map((badge) => (
                    <span className="badge" key={badge}>{badge}</span>
                  ))}
                </div>
              )}
              {log.meta && (
                <div className="meta-info">
                  {log.meta.map(([label, value]) => (
                    <p key={label}>
                      <strong>{label}</strong> {value}
                    </p>
                  ))}
                </div>
              )}
              {log.progress && (
                <div className="progress-container">
                  <div className="progress-bar" style={{ width: "75%" }} />
                </div>
              )}
              {log.payment && (
                <div className="payment-method">
                  <TrackingIcon name="double-check" color="#e84e0e" />
                  <span><strong>Payment Method :</strong> Wire Transfer</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShippingInformation() {
  return (
    <div className="shipping-info-section">
      <h3 className="section-title">Shipping Information</h3>
      <div className="info-cards-grid">
        <div className="info-card">
          <div className="card-header">
            <div className="icon-box orange">
              <TrackingIcon name="pin" />
            </div>
            <h4>Shipping Address</h4>
          </div>
          <div className="card-body">
            <p className="company-name">Anderson Wholesale Inc.</p>
            <p className="address">
              1234 Commerce Street, Suite 500,<br />
              New York, NY 10012,<br />
              United States
            </p>
            <div className="contact-meta">
              <p><strong>Contact :</strong> +1 (555) 123-4567</p>
              <p><strong>Email :</strong> demo@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="info-card">
          <div className="card-header">
            <div className="icon-box green">
              <TrackingIcon name="building" />
            </div>
            <h4>Supplier Information</h4>
          </div>
          <div className="card-body">
            <p className="company-name">Global Food&apos;s Manufacturing Co.</p>
            <p className="address">
              789 Industrial Park Road,<br />
              Guangzhou, Guangdong 510000,<br />
              China
            </p>
            <div className="contact-meta">
              <p><strong>Contact :</strong> +1 (555) 123-4567</p>
              <p><strong>Email :</strong> demo@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <div className="carrier-details-card">
        <div className="carrier-header">
          <h4>Carrier Details</h4>
          <div className="status-badge">
            <TrackingIcon name="clock" />
            <span>Awaiting Shipment</span>
          </div>
        </div>
        <div className="carrier-grid">
          <div className="grid-item">
            <label>Carrier Name</label>
            <p>To be assigned</p>
          </div>
          <div className="separator" />
          <div className="grid-item">
            <label>Tracking Number</label>
            <p>Will be available soon</p>
          </div>
          <div className="separator" />
          <div className="grid-item">
            <label>Shipping Method</label>
            <p>Express Air Freight</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderItems() {
  return (
    <div className="order-items-section">
      <h3 className="section-title">Order Items</h3>
      <div className="product-list">
        {products.map((product) => (
          <div className="product-row" key={product.name}>
            <div className="product-left">
              <div className="product-img">
                <img src={`/assets/img/inner-page/${product.image}`} alt="img" />
              </div>
              <div className="product-info">
                <h4>{product.name}</h4>
                <p className="sku">SKU: {product.sku}</p>
                <div className="qty-unit">
                  <span><strong>Quantity :</strong> 200 units</span>
                  <span><strong>Unit Price :</strong> $45.00</span>
                </div>
              </div>
            </div>
            <div className="product-right">
              <span className="item-total">$211.70</span>
              <div className="stock-status">
                <TrackingIcon name="double-check" />
                <span>In Stock</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="pricing-summary-card">
        <div className="summary-row">
          <span className="label">Base Price</span><span className="val">$45</span>
        </div>
        <div className="summary-row">
          <span className="label">State Tax</span><span className="val">$2.50</span>
        </div>
        <div className="summary-row">
          <span className="label">Shipping</span><span className="val">Free</span>
        </div>
        <div className="summary-row">
          <span className="label">Discount</span><span className="val">-$9</span>
        </div>
        <div className="summary-divider" />
        <div className="summary-row total-row">
          <span className="label">Total</span><span className="total-val">$39.50</span>
        </div>
      </div>
    </div>
  );
}

function SummarySidebar() {
  return (
    <div className="view-order-tracking-sidebar-area">
      <div className="summary-card">
        <h2 className="title">Quick Summary</h2>
        <div className="info-row">
          <span className="label">Order Status</span>
          <span className="status-badge">Packaging</span>
        </div>
        <div className="info-row">
          <span className="label">Total Items</span><span className="value">500 units</span>
        </div>
        <div className="info-row">
          <span className="label">Order Value</span><span className="value">$18,450.00</span>
        </div>
        <div className="info-row">
          <span className="label">Payment Status</span>
          <span className="payment-status">
            <TrackingIcon name="check-circle" color="#10b981" width={18} /> Paid
          </span>
        </div>
        <div className="info-row no-border">
          <span className="label">Est. Delivery</span>
          <span className="delivery-date">Apr 22, 2026</span>
        </div>
        <div className="action-buttons">
          <Link className="btn-primary" href="/contact">
            <TrackingIcon name="message" width={18} /> Message Supplier
          </Link>
          <Link className="btn-secondary" href="/contact">
            <TrackingIcon name="phone" width={18} /> Request Call Back
          </Link>
        </div>
      </div>
      <div className="supplier-card">
        <div className="header-sectionss">
          <div className="profile-img">
            <img src="/assets/img/inner-page/profile.png" alt="img" />
          </div>
          <div className="header-info">
            <h2 className="company-name">Global Food’s Manufacturing Co.</h2>
            <div className="rating-row">
              <div className="stars">
                <div className="star">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={index}><i className="fa-sharp fa-solid fa-star" /></span>
                  ))}
                </div>
              </div>
              <span className="review-count">(35.36k reviews)</span>
            </div>
          </div>
        </div>
        <div className="info-list">
          <div className="info-item">
            <TrackingIcon name="check" color="#059669" />
            <span>Verified Supplier</span>
          </div>
          <div className="info-item">
            <TrackingIcon name="star" color="#059669" />
            <span>12+ Years in Business</span>
          </div>
          <div className="info-item">
            <TrackingIcon name="shield" color="#059669" />
            <span>Trade Assurance Protected</span>
          </div>
        </div>
        <LocalTrackingAction
          className="profile-btn"
          message="Supplier profiles are not available in this demo."
        >
          <TrackingIcon name="message" width={22} /> View Supplier Profile
        </LocalTrackingAction>
      </div>
      <div className="help-card">
        <h2 className="main-title">Need Help?</h2>
        <Link className="support-item" href="/contact">
          <div className="icon-circle chat-bg">
            <TrackingIcon name="headset" color="#e64a19" width={24} />
          </div>
          <div className="text-info">
            <h3 className="item-heading">Live Chat Support</h3>
            <p className="sub-text">Available 24/7</p>
          </div>
          <div className="arrow-icon"><TrackingIcon name="arrow-right" color="#4b5563" width={24} /></div>
        </Link>
        <Link className="support-item" href="/faq">
          <div className="icon-circle faq-bg">
            <TrackingIcon name="help" color="#059669" width={24} />
          </div>
          <div className="text-info">
            <h3 className="item-heading">FAQs</h3>
            <p className="sub-text">Common questions</p>
          </div>
          <div className="arrow-icon"><TrackingIcon name="arrow-right" color="#4b5563" width={24} /></div>
        </Link>
        <Link className="support-item" href="/contact">
          <div className="icon-circle report-bg">
            <TrackingIcon name="report" color="#b45309" width={24} />
          </div>
          <div className="text-info">
            <h3 className="item-heading">Report Issue</h3>
            <p className="sub-text">Resolution center</p>
          </div>
          <div className="arrow-icon"><TrackingIcon name="arrow-right" color="#4b5563" width={24} /></div>
        </Link>
      </div>
      <div className="actions-card">
        <h2 className="title-text">Quick Actions</h2>
        <div className="action-row">
          <div className="icon-box orange-theme"><TrackingIcon name="download" color="#e64a19" width={24} /></div>
          <span className="action-label">Download Invoice</span>
        </div>
        <div className="action-row">
          <div className="icon-box green-theme"><TrackingIcon name="document" color="#059669" width={24} /></div>
          <span className="action-label">Export Order Details</span>
        </div>
        <div className="action-row">
          <div className="icon-box gold-theme"><TrackingIcon name="share" color="#b45309" width={24} /></div>
          <span className="action-label">Share Tracking Link</span>
        </div>
      </div>
    </div>
  );
}

function RecentOrders() {
  return (
    <div className="recent-orders-section">
      <h3 className="section-title">Recent Orders</h3>
      <div className="orders-grid">
        {recentOrders.map((order) => (
          <div className="order-item-card" key={order.name}>
            <div className="card-top">
              <span className="sku-text">#SKU: WH-BT-5000-BLK</span>
              <span className={`status-badge ${order.status}`}>
                {order.status === "in-transit" ? "In Transit" : "Delivered"}
              </span>
            </div>
            <div className="card-content">
              <div className="img-box">
                <img src={`/assets/img/inner-page/${order.image}`} alt="img" />
              </div>
              <div className="info-box">
                <h4>{order.name}</h4>
                <p>300 units</p>
              </div>
            </div>
            <div className="card-footer">
              <span className="label">Delivered on</span>
              <span className="date">{order.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ViewOrderTrackingContent() {
  return (
    <section className="view-order-tracking-section fix section-padding">
      <div className="container">
        <div className="view-order-tracking-wrapper">
          <div className="order-tracking-container">
            <div className="order-tracking-card">
              <div className="content-left">
                <h2 className="title">Order Tracking</h2>
                <p className="subtitle">
                  Track your Food&apos;s order journey from production to delivery
                </p>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="icon orange-box">
                      <TrackingIcon name="package" color="#e84e0e" />
                    </span>
                    <p>Order ID : <span className="val">WH-2024-785632</span></p>
                  </div>
                  <div className="info-item">
                    <span className="icon green-cal">
                      <TrackingIcon name="calendar" color="#038b43" />
                    </span>
                    <p>Order Date : <span className="val">March 15, 2026</span></p>
                  </div>
                  <div className="info-item">
                    <span className="icon orange-box">
                      <TrackingIcon name="package" color="#e84e0e" />
                    </span>
                    <p>Est. Delivery : <span className="val">April 22, 2026</span></p>
                  </div>
                </div>
              </div>
              <div className="actions-right">
                <Link className="btn btn-contact" href="/contact">
                  <TrackingIcon name="message" width={18} /> Contact Supplier
                </Link>
                <LocalTrackingAction
                  className="btn btn-invoice"
                  message="Invoice download is not connected yet."
                >
                  <TrackingIcon name="download" width={18} /> Download Invoice
                </LocalTrackingAction>
              </div>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-xl-8">
              <OrderJourney />
              <ActivityLog />
              <ShippingInformation />
              <OrderItems />
            </div>
            <div className="col-xl-4">
              <SummarySidebar />
            </div>
          </div>
          <RecentOrders />
        </div>
      </div>
    </section>
  );
}
