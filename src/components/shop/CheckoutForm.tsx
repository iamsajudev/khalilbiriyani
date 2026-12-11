"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { apiRequest, ApiError, unwrapData } from "@/lib/api";
import { formatPrice } from "./products";
import { useShop } from "./ShopProvider";

export default function CheckoutForm() {
  const {
    cartItems,
    cartSubtotal,
    cartLoading,
    couponCode,
    clearCart,
  } = useShop();
  const router = useRouter();
  const idempotencyKey = useRef("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    try {
      if (!idempotencyKey.current) {
        idempotencyKey.current =
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      }
      const payload = await apiRequest<unknown>("checkout/place", {
        method: "POST",
        body: JSON.stringify({
          idempotency_key: idempotencyKey.current,
          payment_method: "cod",
          customer_name: String(formData.get("name") ?? ""),
          customer_email: String(formData.get("email") ?? ""),
          customer_phone: String(formData.get("phone") ?? ""),
          shipping_address: {
            name: String(formData.get("name") ?? ""),
            address_line_1: String(formData.get("address") ?? ""),
            country_code: "BD",
          },
          coupon_code:
            String(formData.get("coupon") ?? "").trim() ||
            couponCode ||
            undefined,
        }),
      });
      const data = unwrapData<Record<string, unknown>>(payload);
      const order = (data?.order ?? data ?? {}) as Record<string, unknown>;
      const orderNumber = String(
        order.order_number ?? order.number ?? order.id ?? "",
      );
      clearCart();
      router.push(
        orderNumber
          ? `/order-success?order=${encodeURIComponent(orderNumber)}`
          : "/order-success",
      );
    } catch (apiError) {
      setError(apiError instanceof ApiError ? apiError.message : "Could not place the order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="checkout-section fix section-padding">
      <div className="container">
        <div className="checkout-single-wrapper">
          <div className="checkout-single boxshado-single">
            <h2>Checkout</h2>
            <p>Cash on delivery. Totals are confirmed by the server.</p>
            {cartLoading ? (
              <p>Loading your server cart...</p>
            ) : cartItems.length > 0 ? (
              <>
                <ul>
                  {cartItems.map(({ product, quantity }) => (
                    <li key={product.id}>
                      {product.name} × {quantity} —{" "}
                      {formatPrice(product.price * quantity)}
                    </li>
                  ))}
                </ul>
                <p>
                  Cart subtotal: <strong>{formatPrice(cartSubtotal)}</strong>
                </p>
              </>
            ) : (
              <p>Your cart is empty.</p>
            )}
            {cartItems.length > 0 && (
              <form className="mt-4" onSubmit={handlePlaceOrder}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input className="form-control" name="name" placeholder="Full name" autoComplete="name" required />
                  </div>
                  <div className="col-md-6">
                    <input className="form-control" name="email" type="email" placeholder="Email" autoComplete="email" required />
                  </div>
                  <div className="col-md-6">
                    <input className="form-control" name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required />
                  </div>
                  <div className="col-md-6">
                    <input className="form-control" name="coupon" defaultValue={couponCode} placeholder="Coupon code (optional)" />
                  </div>
                  <div className="col-12">
                    <input className="form-control" name="address" placeholder="Delivery address" autoComplete="street-address" required />
                  </div>
                </div>
                <button type="submit" className="theme-btn mt-4" disabled={submitting}>
                  {submitting ? "Placing order..." : "Place cash-on-delivery order"}
                </button>
              </form>
            )}
            {error && <p role="alert" className="mt-3">{error}</p>}
            <div className="d-flex flex-wrap gap-3">
              <Link href="/shop" className="theme-btn alt-color radius-xs">
                Return to menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
