"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ApiError, apiRequest, unwrapData } from "@/lib/api";
import { useAuthStore } from "@/stores/auth-store";
import { mapApiProduct, type ShopProduct } from "./products";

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
  cartLoading: boolean;
  couponCode: string;
  quotedTotal: number | null;
  shopError: string;
  clearShopError: () => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<boolean>;
  addToCart: (product: ShopProduct, quantity?: number) => Promise<boolean>;
  updateCartQuantity: (productId: string, quantity: number) => Promise<boolean>;
  removeFromCart: (productId: string) => Promise<boolean>;
  toggleWishlist: (product: ShopProduct) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<boolean>;
  isWishlisted: (productId: string) => boolean;
};

const ShopContext = createContext<ShopContextValue | null>(null);

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function cartLinesFrom(payload: unknown): CartLine[] {
  const data = unwrapData<Record<string, unknown>>(payload);
  const rows = Array.isArray(data?.items)
    ? data.items
    : Array.isArray(data)
      ? data
      : [];

  return rows.map((value) => {
    const row = record(value);
    const variant = record(row.variant);
    const product = record(row.product ?? variant.product);
    const mapped = mapApiProduct({
      ...product,
      variants: [
        {
          ...variant,
          id: variant.id ?? row.variant_id,
          effective_price_minor:
            row.unit_price_minor ??
            row.price_minor ??
            variant.effective_price_minor,
        },
      ],
    });
    const slug = String(
      product.slug ??
        row.product_slug ??
        product.id ??
        row.product_id ??
        variant.product_id ??
        variant.id ??
        "",
    );
    return {
      product: {
        ...mapped,
        id: slug,
        productId: String(product.id ?? row.product_id ?? ""),
        variantId:
          typeof (variant.id ?? row.variant_id) === "number"
            ? Number(variant.id ?? row.variant_id)
            : undefined,
        name: String(product.name ?? variant.name ?? row.name ?? "Product"),
        price: mapped.price,
        image: mapped.image,
      },
      quantity: Math.max(1, Number(row.quantity ?? 1)),
    };
  });
}

function findCartLine(cartItems: CartLine[], itemId: string): CartLine | undefined {
  return (
    cartItems.find(
      (item) =>
        item.product.variantId !== undefined &&
        String(item.product.variantId) === itemId,
    ) ?? cartItems.find((item) => item.product.id === itemId)
  );
}

function wishlistProductsFrom(payload: unknown): ShopProduct[] {
  const data = unwrapData<unknown[]>(payload);
  if (!Array.isArray(data)) return [];
  return data.map((value) => {
    const row = record(value);
    const rawProduct = row.product ?? row;
    const product = mapApiProduct(rawProduct);
    const variant = record(row.variant);
    return {
      ...product,
      productId: product.productId || String(row.product_id ?? ""),
      variantId:
        typeof variant.id === "number" ? variant.id : product.variantId,
    };
  });
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [wishlistState, setWishlistState] = useState<{
    userId: string;
    items: ShopProduct[];
  }>();
  const [serverSubtotal, setServerSubtotal] = useState<number | null>(null);
  const [quotedTotal, setQuotedTotal] = useState<number | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [shopError, setShopError] = useState("");
  const [cartLoaded, setCartLoaded] = useState(false);
  const user = useAuthStore((state) => state.user);
  const mergedUserId = useRef<string | null>(null);
  const wishlistItems = useMemo(
    () =>
      user && wishlistState?.userId === user.id ? wishlistState.items : [],
    [user, wishlistState],
  );

  const refreshCart = async () => {
    const payload = await apiRequest<unknown>("cart");
    const data = unwrapData<Record<string, unknown>>(payload);
    setCartItems(cartLinesFrom(payload));
    const subtotalMinor = data?.subtotal_minor ?? data?.subtotal;
    setServerSubtotal(
      typeof subtotalMinor === "number" ? subtotalMinor / 100 : null,
    );
  };

  useEffect(() => {
    let cancelled = false;
    const loadCart = async () => {
      try {
        const payload = await apiRequest<unknown>("cart");
        if (cancelled) return;
        const data = unwrapData<Record<string, unknown>>(payload);
        setCartItems(cartLinesFrom(payload));
        const subtotalMinor = data?.subtotal_minor ?? data?.subtotal;
        setServerSubtotal(
          typeof subtotalMinor === "number" ? subtotalMinor / 100 : null,
        );
      } catch (error) {
        if (!cancelled) {
          setShopError(
            error instanceof Error ? error.message : "Could not load your cart.",
          );
        }
      } finally {
        if (!cancelled) setCartLoaded(true);
      }
    };
    void loadCart();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user) {
      mergedUserId.current = null;
      return;
    }

    let cancelled = false;
    void apiRequest<unknown>("account/wishlist")
      .then((payload) => {
        if (!cancelled) {
          setWishlistState({
            userId: user.id,
            items: wishlistProductsFrom(payload),
          });
        }
      })
      .catch((error: unknown) => {
        if (
          !cancelled &&
          (!(error instanceof ApiError) || error.status !== 401)
        ) {
          setShopError(
            error instanceof Error
              ? error.message
              : "Could not load your wishlist.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    if (!user || !cartLoaded || mergedUserId.current === user.id) return;
    mergedUserId.current = user.id;
    if (!cartItems.length) return;

    void apiRequest<unknown>("cart/merge", {
      method: "POST",
      body: JSON.stringify({}),
    })
      .then(() => refreshCart())
      .catch((error: unknown) => {
        setShopError(
          error instanceof Error
            ? error.message
            : "Could not merge the guest cart into your account.",
        );
      });
  }, [user, cartLoaded, cartItems]);

  const value = useMemo<ShopContextValue>(() => {
    const runAction = async (action: () => Promise<void>): Promise<boolean> => {
      setShopError("");
      try {
        await action();
        return true;
      } catch (error) {
        setShopError(
          error instanceof Error ? error.message : "The request failed.",
        );
        return false;
      }
    };

    const addToCart = (product: ShopProduct, quantity = 1) =>
      runAction(async () => {
        if (!product.variantId) {
          throw new Error("This product has no purchasable variant.");
        }
        await apiRequest<unknown>("cart/items", {
          method: "POST",
          body: JSON.stringify({
            variant_id: product.variantId,
            quantity: Math.max(1, Math.floor(quantity)),
          }),
        });
        await refreshCart();
      });

    const updateCartQuantity = (productId: string, quantity: number) =>
      runAction(async () => {
        const line = findCartLine(cartItems, productId);
        if (!line?.product.variantId) {
          throw new Error("The cart item has no valid product variant.");
        }
        await apiRequest<unknown>(`cart/items/${line.product.variantId}`, {
          method: "PATCH",
          body: JSON.stringify({
            quantity: Math.max(1, Math.floor(quantity)),
          }),
        });
        await refreshCart();
      });

    const removeFromCart = (productId: string) =>
      runAction(async () => {
        const line = findCartLine(cartItems, productId);
        if (!line?.product.variantId) {
          throw new Error("The cart item has no valid product variant.");
        }
        await apiRequest<unknown>(`cart/items/${line.product.variantId}`, {
          method: "DELETE",
        });
        await refreshCart();
      });

    const toggleWishlist = (product: ShopProduct) =>
      runAction(async () => {
        if (!user) throw new Error("Sign in to manage your wishlist.");
        const exists = wishlistItems.some((item) => item.id === product.id);
        const productId = product.productId;
        if (!productId) {
          throw new Error("The product is missing its API identifier.");
        }
        if (exists) {
          await apiRequest<unknown>(`account/wishlist/${productId}`, {
            method: "DELETE",
          });
          setWishlistState((current) => ({
            userId: user.id,
            items:
              current?.userId === user.id
                ? current.items.filter((item) => item.id !== product.id)
                : [],
          }));
        } else {
          await apiRequest<unknown>("account/wishlist", {
            method: "POST",
            body: JSON.stringify({ product_id: productId }),
          });
          setWishlistState((current) => ({
            userId: user.id,
            items: [
              ...(current?.userId === user.id ? current.items : []),
              product,
            ],
          }));
        }
      });

    const removeFromWishlist = (productId: string) =>
      runAction(async () => {
        if (!user) throw new Error("Sign in to manage your wishlist.");
        const product = wishlistItems.find((item) => item.id === productId);
        if (!product?.productId) {
          throw new Error("The wishlist item has no valid API identifier.");
        }
        await apiRequest<unknown>(`account/wishlist/${product.productId}`, {
          method: "DELETE",
        });
        setWishlistState((current) => ({
          userId: user.id,
          items:
            current?.userId === user.id
              ? current.items.filter((item) => item.id !== productId)
              : [],
        }));
      });

    const calculatedSubtotal = cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );

    return {
      cartItems,
      wishlistItems,
      wishlistState,
      user,
      cartCount: cartItems.reduce((count, item) => count + item.quantity, 0),
      wishlistCount: wishlistItems.length,
      cartSubtotal: serverSubtotal ?? calculatedSubtotal,
      cartLoading: !cartLoaded,
      couponCode,
      quotedTotal,
      shopError,
      clearShopError: () => setShopError(""),
      clearCart: () => {
        setCartItems([]);
        setServerSubtotal(0);
        setCouponCode("");
        setQuotedTotal(null);
      },
      applyCoupon: (code) =>
        runAction(async () => {
          const normalizedCode = code.trim();
          if (!normalizedCode) throw new Error("Enter a coupon code.");
          const payload = await apiRequest<unknown>("checkout/quote", {
            method: "POST",
            body: JSON.stringify({
              coupon_code: normalizedCode,
              country_code: "BD",
            }),
          });
          const quote = unwrapData<Record<string, unknown>>(payload);
          const totalMinor = quote?.total_minor ?? quote?.grand_total_minor;
          setCouponCode(normalizedCode);
          setQuotedTotal(
            typeof totalMinor === "number" ? totalMinor / 100 : null,
          );
        }),
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted: (productId: string) =>
        wishlistItems.some((item) => item.id === productId),
    };
  }, [
    cartItems,
    wishlistItems,
    wishlistState,
    user,
    serverSubtotal,
    shopError,
    cartLoaded,
    couponCode,
    quotedTotal,
  ]);

  return (
    <ShopContext.Provider value={value}>
      {shopError && (
        <div className="container py-2" role="alert">
          {shopError}
          <button
            type="button"
            className="ms-2 border-0 bg-transparent text-decoration-underline"
            onClick={() => setShopError("")}
          >
            Dismiss
          </button>
        </div>
      )}
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return context;
}
