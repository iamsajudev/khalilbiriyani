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
    href: string;
    style: CSSProperties;
    extraClass: string;
    icon: ReactNode;
};

const BASE_BTN_STYLE: CSSProperties = {
    whiteSpace: "nowrap",
    width: "auto",
    height: "auto",
    minHeight: "34px",
    padding: "6px 12px",
    gap: "8px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1.2,
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.01em",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "6px",
    transition: "transform 0.15s ease, opacity 0.15s ease, box-shadow 0.15s ease",
};

const DISABLED_STYLE: CSSProperties = {
    opacity: 0.55,
    pointerEvents: "none",
    cursor: "not-allowed",
    boxShadow: "none",
};

const ICON_STYLE: CSSProperties = {
    width: "20px",
    height: "20px",
    flexShrink: 0,
};

function UberEatsIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={ICON_STYLE}>
            <path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm0 17.2A7.2 7.2 0 1 1 19.2 12h-3.6a3.6 3.6 0 1 1-3.6-3.6V4.8A7.2 7.2 0 0 1 12 19.2Z" />
        </svg>
    );
}

function GrubhubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={ICON_STYLE}>
            <path d="M12 2C7.03 2 3 5.8 3 10.5c0 2.55 1.18 4.84 3.05 6.4L5.2 21.5l4.45-2.1c.76.13 1.54.2 2.35.2 4.97 0 9-3.8 9-8.5S16.97 2 12 2Zm0 12.2a3.7 3.7 0 1 1 0-7.4 3.7 3.7 0 0 1 0 7.4Z" />
        </svg>
    );
}

function DoorDashIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={ICON_STYLE}>
            <path d="M20.74 7.73A4.74 4.74 0 0 0 16.5 5H2l2.12 3.6h11.66a1.25 1.25 0 0 1 .16 2.49l-6.36.64 2.12 3.6h5.5a4.75 4.75 0 0 0 1.5-6.71Z" />
        </svg>
    );
}

const ORDER_LINKS: OrderLinkItem[] = [
    {
        id: "ubereats",
        label: "ORDER ON UBER EATS",
        href: "https://www.ubereats.com/store/khalil-biriyani-jamaica/yDOlnrqeUzeXnTnohFEwYw?diningMode=DELIVERY&sc=SEARCH_SUGGESTION",
        style: { ...BASE_BTN_STYLE, backgroundColor: "#06C167" },
        extraClass: "",
        icon: <UberEatsIcon />,
    },
    {
        id: "grubhub",
        label: "ORDER ON GRUBHUB",
        href: "https://www.grubhub.com/restaurant/khalil-biryani-house-jamaica-167-20-hillside-avenue-jamaica/15223416",
        style: { ...BASE_BTN_STYLE, backgroundColor: "#ff8c00" },
        extraClass: "",
        icon: <GrubhubIcon />,
    },
    {
        id: "doordash",
        label: "ORDER ON DOORDASH",
        href: "https://www.doordash.com/en-GB/store/khalil-biryani-house-jamaica-jamaica-53192135/126077149/?cursor=eyJzdG9yZV9wcmltYXJ5X3ZlcnRpY2FsX2lkcyI6WzEsMTAwMzMzLDExMDAzNywxMTAwNDUsMTEwMDUyLDExMDA1NSwxMTAwNjIsMTEwMDgyLDExMDA4MywxOTJdLCJjYXJvdXNlbF9pZCI6ImV0YSIsImNhcm91c2VsX3RpdGxlIjoiRmFzdGVzdCBuZWFyIHlvdSJ9&pickup=false",
        style: BASE_BTN_STYLE,
        extraClass: " bg-danger",
        icon: <DoorDashIcon />,
    },
];

export default function OrderButtons({
    displayedProduct = { available: true },
}: OrderButtonsProps) {
    const isDisabled = displayedProduct?.available === false;

    return (
        <div
            className="cart-quantity"
            role="group"
            aria-label="Order online platforms"
            style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}
        >
            {ORDER_LINKS.map(({ id, label, href, style, extraClass, icon }) => {
                const combinedStyle: CSSProperties = isDisabled
                    ? { ...style, ...DISABLED_STYLE }
                    : style;

                if (isDisabled) {
                    return (
                        <span
                            key={id}
                            aria-disabled="true"
                            style={combinedStyle}
                            className={`shop-btn theme-btn${extraClass} disabled`}
                        >
                            {icon}
                            <span>{label}</span>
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
                        className={`shop-btn theme-btn${extraClass}`}
                    >
                        {icon}
                        <span>{label}</span>
                    </Link>
                );
            })}
        </div>
    );
}