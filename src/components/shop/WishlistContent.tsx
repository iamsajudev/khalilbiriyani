"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice } from "./products";
import { useShop } from "./ShopProvider";

export default function WishlistContent() {
  const { wishlistItems, removeFromWishlist, addToCart } = useShop();
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const quantityFor = (id: string) => quantities[id] ?? 1;
  const updateQuantity = (id: string, value: number) => {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1),
    }));
  };

  return (
    <div className="cart-section section-padding">
      <div className="container">
        <div className="cart-list-area">
          <div className="table-responsive">
            <table className="table common-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th><br className="d-block" /></th>
                </tr>
              </thead>
              <tbody>
                {wishlistItems.map((product) => {
                  const quantity = quantityFor(product.id);
                  return (
                    <tr className="align-items-center py-3" key={product.id}>
                      <td>
                        <div className="cart-item-thumb d-flex align-items-center gap-4">
                          <button
                            type="button"
                            aria-label={`Remove ${product.name} from wishlist`}
                            onClick={() => removeFromWishlist(product.id)}
                            className="border-0 bg-transparent p-0 text-reset"
                          >
                            <i className="fas fa-times" />
                          </button>
                          <img className="w-100" src={product.image} alt="product" />
                          <span className="head text-nowrap">{product.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="price-usd">{formatPrice(product.price)}</span>
                      </td>
                      <td className="price-quantity">
                        <div className="quantity d-inline-flex align-items-center justify-content-center gap-1 py-2 px-4 border n50-border_20 text-sm">
                          <button
                            type="button"
                            className="quantityDecrement"
                            aria-label={`Decrease ${product.name} quantity`}
                            onClick={() => updateQuantity(product.id, quantity - 1)}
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
                              updateQuantity(product.id, Number(event.target.value))
                            }
                          />
                          <button
                            type="button"
                            className="quantityIncrement"
                            aria-label={`Increase ${product.name} quantity`}
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                          >
                            <i className="fal fa-plus" />
                          </button>
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="theme-btn add-carts-btns"
                          onClick={async () => {
                            const added = await addToCart(product, quantity);
                            if (added) {
                              setAddedProductId(product.id);
                              router.push("/shop-cart");
                            }
                          }}
                        >
                          Add to cart
                        </button>
                        {addedProductId === product.id && (
                          <span className="visually-hidden" role="status">
                            Added {product.name} to cart.
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {wishlistItems.length === 0 && (
                  <tr>
                    <td colSpan={4}>Your wishlist is empty.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
