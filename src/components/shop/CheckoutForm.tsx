"use client";

import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { formatPrice } from "./products";
import { useShop } from "./ShopProvider";

export default function CheckoutForm() {
  const { cartItems, cartSubtotal } = useShop();

  return (
    <section className="checkout-section fix section-padding">
      <div className="container">
        <div className="checkout-single-wrapper">
          <div className="checkout-single boxshado-single">
            <h2>Demo checkout</h2>
            <p>
              This storefront does not process payments or send orders. No
              payment details are collected here.
            </p>
            {cartItems.length > 0 ? (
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
            <div className="d-flex flex-wrap gap-3">
              <a
                href={mockData.company.orderUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-btn"
              >
                Continue to official ordering
              </a>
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
