"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cartSeed, type ShopProduct, wishlistSeed } from "./products";

type CartLine = {
  product: ShopProduct;
  quantity: number;
};

type ShopContextValue = {
  cartItems: CartLine[];
  wishlistItems: ShopProduct[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  addToCart: (product: ShopProduct, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (product: ShopProduct) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const ShopContext = createContext<ShopContextValue | null>(null);
const sourceWishlistBadgeCount = 5;

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLine[]>(cartSeed);
  const [wishlistItems, setWishlistItems] = useState(wishlistSeed);

  const value = useMemo<ShopContextValue>(() => {
    const addToCart = (product: ShopProduct, quantity = 1) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      setCartItems((current) => {
        const existing = current.find((line) => line.product.id === product.id);
        if (existing) {
          return current.map((line) =>
            line.product.id === product.id
              ? { ...line, quantity: line.quantity + safeQuantity }
              : line,
          );
        }
        return [...current, { product, quantity: safeQuantity }];
      });
    };

    const updateCartQuantity = (productId: string, quantity: number) => {
      const safeQuantity = Number.isFinite(quantity)
        ? Math.max(1, Math.floor(quantity))
        : 1;
      setCartItems((current) =>
        current.map((line) =>
          line.product.id === productId
            ? { ...line, quantity: safeQuantity }
            : line,
        ),
      );
    };

    const removeFromCart = (productId: string) => {
      setCartItems((current) =>
        current.filter((line) => line.product.id !== productId),
      );
    };

    const toggleWishlist = (product: ShopProduct) => {
      setWishlistItems((current) =>
        current.some((item) => item.id === product.id)
          ? current.filter((item) => item.id !== product.id)
          : [...current, product],
      );
    };

    const removeFromWishlist = (productId: string) => {
      setWishlistItems((current) =>
        current.filter((item) => item.id !== productId),
      );
    };

    return {
      cartItems,
      wishlistItems,
      cartCount: cartItems.reduce((count, item) => count + item.quantity, 0),
      wishlistCount:
        sourceWishlistBadgeCount + wishlistItems.length - wishlistSeed.length,
      cartSubtotal: cartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted: (productId: string) =>
        wishlistItems.some((item) => item.id === productId),
    };
  }, [cartItems, wishlistItems]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return context;
}
