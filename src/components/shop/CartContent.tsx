"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { formatPrice } from "./products";
import { useShop } from "./ShopProvider";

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
  const [coupon, setCoupon] = useState("");
  const [message, setMessage] = useState("");

  const handleCoupon = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    const accepted = await applyCoupon(coupon);
    if (accepted) setMessage("Coupon validated by the server.");
  };

  return (
    <>
      <div className="cart-section section-padding">
        <div className="container">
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
                  {cartItems.map(({ product, quantity }) => (
                    <tr className="align-items-center py-3" key={product.id}>
                      <td>
                        <div className="cart-item-thumb d-flex align-items-center gap-4">
                          <button
                            type="button"
                            aria-label={`Remove ${product.name} from cart`}
                            onClick={() => removeFromCart(product.id)}
                            className="border-0 bg-transparent p-0 text-reset"
                          >
                            <i className="fas fa-times" />
                          </button>
                          <img className="w-100" src={product.image} alt={product.name} />
                          <span className="head text-nowrap">{product.name}</span>
                        </div>
                      </td>
                      <td className="text-center">
                        <span className="price-usd">{formatPrice(product.price)}</span>
                      </td>
                      <td className="price-quantity text-center">
                        <div className="quantity d-inline-flex align-items-center justify-content-center gap-1 py-2 px-4 border n50-border_20 text-sm">
                          <button
                            type="button"
                            className="quantityDecrement"
                            aria-label={`Decrease ${product.name} quantity`}
                            onClick={() => updateCartQuantity(product.id, quantity - 1)}
                          >
                            <i className="fal fa-minus" />
                          </button>
                          <input
                            type="text"
                            min="1"
                            value={quantity}
                            className="quantityValue"
                            aria-label={`${product.name} quantity`}
                            onChange={(event) =>
                              updateCartQuantity(
                                product.id,
                                Number(event.target.value),
                              )
                            }
                          />
                          <button
                            type="button"
                            className="quantityIncrement"
                            aria-label={`Increase ${product.name} quantity`}
                            onClick={() => updateCartQuantity(product.id, quantity + 1)}
                          >
                            <i className="fal fa-plus" />
                          </button>
                        </div>
                      </td>
                      <td className="text-center">
                        <span className="price-usd">
                          {formatPrice(product.price * quantity)}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {cartLoading && (
                    <tr>
                      <td colSpan={4}>Loading your cart...</td>
                    </tr>
                  )}
                  {!cartLoading && cartItems.length === 0 && (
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
                  disabled={cartLoading || cartItems.length === 0}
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
                Subtotal <span className="subtotal">{formatPrice(cartSubtotal)}</span>
              </li>
              <li>
                Total <span className="price">{formatPrice(quotedTotal ?? cartSubtotal)}</span>
              </li>
            </ul>
            {cartItems.length > 0 ? (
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
