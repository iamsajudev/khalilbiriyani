import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type ProductAvailability = {
    available?: boolean;
};

type OrderButtonsProps = {
    displayedProduct?: ProductAvailability;
};

type OrderLinkItem = {
    id: string;
    label: string;
    subLabel: string;
    href: string;
    style: CSSProperties;
    icon: ReactNode;
};

const BASE_BTN_STYLE: CSSProperties = {
    flex: "1 1 0",
    minWidth: 0,
    whiteSpace: "nowrap",
    height: "54px",
    padding: "0 18px",
    gap: "10px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1.2,
    fontSize: "13.5px",
    fontWeight: 700,
    letterSpacing: "0.02em",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.14)",
    transition:
        "transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease",
    cursor: "pointer",
};

const DISABLED_STYLE: CSSProperties = {
    opacity: 0.55,
    pointerEvents: "none",
    cursor: "not-allowed",
    boxShadow: "none",
};

const ICON_STYLE: CSSProperties = {
    width: "22px",
    height: "22px",
    flexShrink: 0,
};

function UberEatsIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            style={ICON_STYLE}
        >
            <path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm0 17.2A7.2 7.2 0 1 1 19.2 12h-3.6a3.6 3.6 0 1 1-3.6-3.6V4.8A7.2 7.2 0 0 1 12 19.2Z" />
        </svg>
    );
}

function GrubhubIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            style={ICON_STYLE}
        >
            <path d="M12 2C7.03 2 3 5.8 3 10.5c0 2.55 1.18 4.84 3.05 6.4L5.2 21.5l4.45-2.1c.76.13 1.54.2 2.35.2 4.97 0 9-3.8 9-8.5S16.97 2 12 2Zm0 12.2a3.7 3.7 0 1 1 0-7.4 3.7 3.7 0 0 1 0 7.4Z" />
        </svg>
    );
}

function DoorDashIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            style={ICON_STYLE}
        >
            <path d="M20.74 7.73A4.74 4.74 0 0 0 16.5 5H2l2.12 3.6h11.66a1.25 1.25 0 0 1 .16 2.49l-6.36.64 2.12 3.6h5.5a4.75 4.75 0 0 0 1.5-6.71Z" />
        </svg>
    );
}

const ORDER_LINKS: OrderLinkItem[] = [
    {
        id: "ubereats",
        label: "Uber Eats",
        subLabel: "ORDER NOW",
        href: "https://www.ubereats.com/store/khalil-biriyani-jamaica/yDOlnrqeUzeXnTnohFEwYw?diningMode=DELIVERY&sc=SEARCH_SUGGESTION",
        style: {
            ...BASE_BTN_STYLE,
            background: "linear-gradient(135deg, #06C167 0%, #059b52 100%)",
        },
        icon: <UberEatsIcon />,
    },
    {
        id: "grubhub",
        label: "Grubhub",
        subLabel: "ORDER NOW",
        href: "https://www.grubhub.com/restaurant/khalil-biryani-house-jamaica-167-20-hillside-avenue-jamaica/15223416",
        style: {
            ...BASE_BTN_STYLE,
            background: "linear-gradient(135deg, #ff8c00 0%, #e67600 100%)",
        },
        icon: <GrubhubIcon />,
    },
    {
        id: "doordash",
        label: "DoorDash",
        subLabel: "ORDER NOW",
        href: "https://www.doordash.com/en-GB/store/khalil-biryani-house-jamaica-jamaica-53192135/126077149/?cursor=eyJzdG9yZV9wcmltYXJ5X3ZlcnRpY2FsX2lkcyI6WzEsMTAwMzMzLDExMDAzNywxMTAwNDUsMTEwMDUyLDExMDA1NSwxMTAwNjIsMTEwMDgyLDExMDA4MywxOTJdLCJjYXJvdXNlbF9pZCI6ImV0YSIsImNhcm91c2VsX3RpdGxlIjoiRmFzdGVzdCBuZWFyIHlvdSJ9&pickup=false",
        style: {
            ...BASE_BTN_STYLE,
            background: "linear-gradient(135deg, #ff3008 0%, #d92402 100%)",
        },
        icon: <DoorDashIcon />,
    },
];

export default function OrderButtons({
    displayedProduct = { available: true },
}: OrderButtonsProps) {
    const isDisabled = displayedProduct?.available === false;

    return (
        <>
            <style>{`
        .kbh-order-row {
          display: flex;
          flex-wrap: nowrap;
          gap: 12px;
          width: 100%;
          align-items: stretch;
        }
        .kbh-order-btn {
          flex: 1 1 0;
          min-width: 0;
          height: 56px;
          padding: 0 14px;
          gap: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          color: #fff !important;
          text-decoration: none !important;
          font-weight: 700;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16);
          transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
        }
        .kbh-order-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.24);
          filter: brightness(1.04);
        }
        .kbh-order-btn:active {
          transform: translateY(0);
        }
        .kbh-order-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .kbh-order-icon svg {
          width: 15px;
          height: 15px;
        }
        .kbh-order-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          line-height: 1.1;
          min-width: 0;
          text-align: left;
        }
        .kbh-order-sub {
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          opacity: 0.85;
          text-transform: uppercase;
        }
        .kbh-order-main {
          font-size: 14.5px;
          font-weight: 800;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .kbh-order-row {
            flex-direction: column;
            gap: 10px;
          }
          .kbh-order-btn {
            width: 100%;
            justify-content: flex-start;
            padding: 0 20px;
          }
        }
      `}</style>

            <div
                className="kbh-order-row mt-3"
                role="group"
                aria-label="Order online platforms"
            >
                {ORDER_LINKS.map(({ id, label, subLabel, href, style, icon }) => {
                    const combinedStyle: CSSProperties = isDisabled
                        ? { ...style, ...DISABLED_STYLE }
                        : style;

                    if (isDisabled) {
                        return (
                            <span
                                key={id}
                                aria-disabled="true"
                                style={combinedStyle}
                                className="kbh-order-btn disabled"
                            >
                                <span className="kbh-order-icon">{icon}</span>
                                <span className="kbh-order-text">
                                    <span className="kbh-order-sub">{subLabel}</span>
                                    <span className="kbh-order-main">{label}</span>
                                </span>
                            </span>
                        );
                    }

                    return (
                        <Link
                            key={id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${label} (opens in a new tab)`}
                            style={combinedStyle}
                            className="kbh-order-btn"
                        >
                            <span className="kbh-order-icon">{icon}</span>
                            <span className="kbh-order-text">
                                <span className="kbh-order-sub">{subLabel}</span>
                                <span className="kbh-order-main">{label}</span>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </>
    );
}