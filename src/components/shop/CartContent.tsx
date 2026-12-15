"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useShop } from "./ShopProvider";

const FALLBACK_IMAGE = "/assets/img/logo/mainlogo.svg";

function parseUsdNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.-]/g, "");
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function formatUsd(value: unknown): string {
  const num = parseUsdNumber(value);
  if (num === null) return "$0.00";
  return `$${num.toFixed(2)}`;
}

type CartItemLike = {
  product: {
    id: number | string;
    name: string;
    price?: number | string;
    image?: string;
    variantId?: number | string;
  };
  quantity: number;
  id?: number | string;
  itemId?: number | string;
  cartItemId?: number | string;
  rowId?: number | string;
  price?: number | string;
  unitPrice?: number | string;
};

function getItemUnitPrice(entry: CartItemLike): number {
  const rec = entry as unknown as Record<string, unknown>;
  return (
    parseUsdNumber(entry.product?.price) ??
    parseUsdNumber(rec.unit_price) ??
    parseUsdNumber(rec.price) ??
    0
  );
}

function getItemImage(entry: CartItemLike): string {
  const rec = entry.product as unknown as Record<string, unknown>;
  const rawImage =
    (typeof entry.product?.image === "string" && entry.product.image.trim()) ||
    (typeof rec?.gridImage === "string" && rec.gridImage.trim()) ||
    (typeof rec?.listImage === "string" && rec.listImage.trim()) ||
    "";

  if (!rawImage || rawImage.includes("/assets/img/shop/")) {
    return FALLBACK_IMAGE;
  }
  return rawImage;
}

function getCartRowKey(entry: CartItemLike, idx: number): string {
  return String(
    entry.id ??
      entry.itemId ??
      entry.cartItemId ??
      entry.rowId ??
      entry.product?.variantId ??
      entry.product?.id ??
      idx,
  );
}

export default function CartContent() {
  const {
    cartItems,
    cartSubtotal,
    cartLoading,
    couponCode,
    quotedTotal,
    applyCoupon,
    updateCartQuantity,
    removeFromCart,
  } = useShop();

  const typedItems = cartItems as unknown as CartItemLike[];

  const [coupon, setCoupon] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [busyKey, setBusyKey] = useState<string>("");

  const visibleItems = typedItems;

  const handleCoupon = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setErrorMsg("");
    try {
      const accepted = await applyCoupon(coupon);
      if (accepted) {
        setMessage("Coupon validated by the server.");
      } else {
        setErrorMsg("Coupon could not be applied.");
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to apply coupon.",
      );
    }
  };

  const handleRemove = async (entry: CartItemLike, rowKey: string) => {
    if (busyKey) return;
    setBusyKey(rowKey);
    setErrorMsg("");
    setMessage("");

    try {
      const removed = await removeFromCart(
        String(entry.product.variantId ?? entry.product.id),
      );
      if (!removed) {
        setErrorMsg("Could not remove this item from your cart.");
      }
    } finally {
      setBusyKey("");
    }
  };

  const handleQtyChange = async (
    entry: CartItemLike,
    nextQty: number,
    rowKey: string,
  ) => {
    if (busyKey) return;
    const safeQty = Math.max(1, Number.isFinite(nextQty) ? nextQty : 1);
    setBusyKey(rowKey);
    setErrorMsg("");
    try {
      await updateCartQuantity(
        String(entry.product.variantId ?? entry.product.id),
        safeQty,
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not update quantity.",
      );
    } finally {
      setBusyKey("");
    }
  };

  const computedSubtotal = visibleItems.reduce(
    (sum, item) => sum + getItemUnitPrice(item) * (Number(item.quantity) || 1),
    0,
  );

  const displaySubtotal =
    parseUsdNumber(cartSubtotal) !== null &&
    Number(cartSubtotal) > 0
      ? Number(cartSubtotal)
      : computedSubtotal;

  const displayTotal =
    quotedTotal !== null &&
    quotedTotal !== undefined
      ? parseUsdNumber(quotedTotal) ?? displaySubtotal
      : displaySubtotal;

  return (
    <>
      <div className="cart-section section-padding">
        <div className="container">
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 d-flex justify-content-between align-items-center gap-3 rounded border border-danger bg-danger-subtle px-3 py-2 text-danger"
              style={{ position: "relative", zIndex: 20 }}
            >
              <span>{errorMsg}</span>
              <button
                type="button"
                aria-label="Close alert"
                onClick={() => setErrorMsg("")}
                style={{
                  background: "transparent",
                  border: "1px solid currentColor",
                  borderRadius: "6px",
                  color: "inherit",
                  fontWeight: 700,
                  lineHeight: 1,
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
          )}

          <div className="cart-list-area">
            <div className="table-responsive">
              <table className="table common-table">
                <thead>
                  <tr>
                    <th className="text-center">Product</th>
                    <th className="text-center">Price</th>
                    <th className="text-center">Quantity</th>
                    <th className="text-center">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleItems.map((entry, idx) => {
                    const rowKey = getCartRowKey(entry, idx);
                    const qty = Number(entry.quantity) || 1;
                    const unitPrice = getItemUnitPrice(entry);
                    const lineSubtotal = unitPrice * qty;
                    const imgSrc = getItemImage(entry);
                    const isBusy = busyKey === rowKey;

                    return (
                      <tr className="align-items-center py-3" key={rowKey}>
                        <td>
                          <div className="cart-item-thumb d-flex align-items-center gap-4">
                            <button
                              type="button"
                              disabled={isBusy}
                              aria-label={`Remove ${entry.product.name} from cart`}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                void handleRemove(entry, rowKey);
                              }}
                              className="border-0 bg-transparent p-0 text-reset"
                              style={{
                                position: "relative",
                                zIndex: 25,
                                pointerEvents: "auto",
                                cursor: isBusy ? "not-allowed" : "pointer",
                                minWidth: "28px",
                                minHeight: "28px",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              {isBusy ? "…" : <i className="fas fa-times" />}
                            </button>
                            <img
                              src={imgSrc}
                              alt={entry.product.name}
                              style={{
                                width: "76px",
                                height: "76px",
                                objectFit: "cover",
                                borderRadius: "10px",
                              }}
                            />
                            <span className="head text-nowrap">
                              {entry.product.name}
                            </span>
                          </div>
                        </td>
                        <td className="text-center">
                          <span className="price-usd">
                            {formatUsd(unitPrice)}
                          </span>
                        </td>
                        <td className="price-quantity text-center">
                          <div className="quantity d-inline-flex align-items-center justify-content-center gap-1 py-2 px-4 border n50-border_20 text-sm">
                            <button
                              type="button"
                              disabled={isBusy || qty <= 1}
                              className="quantityDecrement"
                              aria-label={`Decrease ${entry.product.name} quantity`}
                              onClick={() =>
                                handleQtyChange(entry, qty - 1, rowKey)
                              }
                            >
                              <i className="fal fa-minus" />
                            </button>
                            <input
                              type="text"
                              min="1"
                              value={qty}
                              className="quantityValue"
                              aria-label={`${entry.product.name} quantity`}
                              onChange={(event) =>
                                handleQtyChange(
                                  entry,
                                  Number(event.target.value),
                                  rowKey,
                                )
                              }
                            />
                            <button
                              type="button"
                              disabled={isBusy}
                              className="quantityIncrement"
                              aria-label={`Increase ${entry.product.name} quantity`}
                              onClick={() =>
                                handleQtyChange(entry, qty + 1, rowKey)
                              }
                            >
                              <i className="fal fa-plus" />
                            </button>
                          </div>
                        </td>
                        <td className="text-center">
                          <span className="price-usd">
                            {formatUsd(lineSubtotal)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {cartLoading && (
                    <tr>
                      <td colSpan={4}>Loading your cart...</td>
                    </tr>
                  )}
                  {!cartLoading && visibleItems.length === 0 && (
                    <tr>
                      <td colSpan={4}>Your cart is empty.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="coupon-items d-flex flex-md-nowrap flex-wrap justify-content-between align-items-center gap-4 pt-4">
              <form
                onSubmit={handleCoupon}
                className="d-flex flex-sm-nowrap flex-wrap align-items-center gap-3"
              >
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  name="coupon"
                  value={coupon}
                  onFocus={() => {
                    if (!coupon && couponCode) setCoupon(couponCode);
                  }}
                  onChange={(event) => setCoupon(event.target.value)}
                />
                <button
                  type="submit"
                  className="theme-btn alt-color radius-xs"
                  disabled={cartLoading || visibleItems.length === 0}
                >
                  Apply coupon
                </button>
              </form>
              <p className="mb-0">Server-backed cart and checkout.</p>
            </div>
            {message && <p role="status">{message}</p>}
          </div>
        </div>
      </div>

      <div className="cart-total-area section-padding pt-0">
        <div className="container">
          <div className="cart-total-items">
            <h2>Cart totals</h2>
            <ul>
              <li>
                Subtotal{" "}
                <span className="subtotal">{formatUsd(displaySubtotal)}</span>
              </li>
              <li>
                Total <span className="price">{formatUsd(displayTotal)}</span>
              </li>
            </ul>
            {visibleItems.length > 0 ? (
              <Link href="/checkout" className="theme-btn">
                Proceed to checkout
              </Link>
            ) : (
              <Link href="/shop" className="theme-btn">
                Browse the menu
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}