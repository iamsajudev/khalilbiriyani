"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type SyntheticEvent,
} from "react";
import { useShop } from "./ShopProvider";
import { formatPrice, type CatalogProduct } from "./products";

const cardShape = (
  <svg
    width="292"
    height="162"
    viewBox="0 0 292 162"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"
      fill="#F4F1EA"
    />
  </svg>
);
const FALLBACK_IMAGE = "/catering/asdasd.jpg";

function applyImageFallback(img: HTMLImageElement) {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = "true";
  img.src = FALLBACK_IMAGE;
}

export default function ProductCardCatering({
  product,
  list = false,
  href,
}: {
  product: CatalogProduct;
  list?: boolean;
  href?: string;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [imageReady, setImageReady] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  const productHref = href ?? `/shop/${encodeURIComponent(product.id)}`;
  const wishlisted = isWishlisted(product.id);

  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    setImageReady(false);
    applyImageFallback(event.currentTarget);
  };

  useEffect(() => {
    const img = imageRef.current;
    if (!img?.complete) return;

    if (img.naturalWidth > 0) {
      setImageReady(true);
    } else {
      applyImageFallback(img);
    }
  }, [list, product.gridImage, product.listImage]);

  const handleAdd = (amount = 1) => {
    void addToCart(
      { ...product, image: list ? product.listImage : product.gridImage },
      amount,
    );
  };

  const handleWishlistClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(product);
  };

  const handleCartClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    handleAdd();
  };

  if (list) {
    return (
      <article className="kbh-pcard-list">
        <style jsx>{`
          .kbh-pcard-list {
            display: flex;
            background: #ffffff;
            border: 1px solid #eceae4;
            border-radius: 18px;
            overflow: hidden;
            transition: box-shadow 0.25s ease, transform 0.25s ease;
          }
          .kbh-pcard-list:hover {
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.07);
            transform: translateY(-2px);
          }
          .kbh-pcard-list-thumb {
            position: relative;
            width: 280px;
            min-height: 220px;
            flex-shrink: 0;
            background: #f7f6f2;
            overflow: hidden;
          }
          .kbh-pcard-list-thumb img {
            position: relative;
            z-index: 2;
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease, opacity 0.2s ease;
          }
          .kbh-pcard-image-placeholder {
            position: absolute;
            inset: 0;
            z-index: 1;
            border-radius: inherit;
            background: linear-gradient(
              100deg,
              #eeece7 25%,
              #f8f7f4 45%,
              #eeece7 65%
            );
            background-size: 220% 100%;
            animation: kbh-pcard-image-shimmer 1.5s ease-in-out infinite;
          }
          @keyframes kbh-pcard-image-shimmer {
            to {
              background-position: -220% 0;
            }
          }
          .kbh-pcard-list:hover .kbh-pcard-list-thumb img {
            transform: scale(1.05);
          }
          .kbh-pcard-list-body {
            flex: 1;
            padding: 22px 24px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-width: 0;
          }
          .kbh-pcard-list-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 8px;
          }
          .kbh-pcard-list-title {
            margin: 0;
            font-size: 20px;
            font-weight: 700;
            color: #111827;
          }
          .kbh-pcard-list-title a {
            color: inherit;
            text-decoration: none;
          }
          .kbh-pcard-list-title a:hover {
            color: #e64103;
          }
          .kbh-pcard-list-price {
            font-size: 20px;
            font-weight: 800;
            color: #0f8f43;
            white-space: nowrap;
          }
          .kbh-pcard-list-desc {
            color: #6b7280;
            font-size: 14px;
            margin: 0 0 16px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .kbh-pcard-list-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
          }
          .kbh-qty-box {
            display: inline-flex;
            align-items: center;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            height: 40px;
            background: #ffffff;
          }
          .kbh-qty-btn {
            width: 34px;
            height: 100%;
            border: none;
            background: transparent;
            color: #374151;
            font-weight: 700;
            cursor: pointer;
          }
          .kbh-qty-input {
            width: 42px;
            height: 100%;
            border: none;
            text-align: center;
            font-weight: 600;
            color: #111827;
            outline: none;
            background: transparent;
          }
          .kbh-add-btn {
            height: 40px;
            padding: 0 20px;
            border-radius: 8px;
            border: none;
            background: #e64103;
            color: #ffffff;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .kbh-add-btn:hover:not(:disabled) {
            background: #c93802;
          }
          .kbh-wish-btn-sm {
            height: 40px;
            padding: 0 14px;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
            background: #ffffff;
            color: #374151;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .kbh-wish-btn-sm.active {
            color: #dc2626;
            border-color: #fecaca;
            background: #fef2f2;
          }
          @media (max-width: 767px) {
            .kbh-pcard-list {
              flex-direction: column;
            }
            .kbh-pcard-list-thumb {
              width: 100%;
              height: 235px;
              min-height: 235px;
            }
          }
        `}</style>

        <div className="kbh-pcard-list-thumb">
          <span
            className="kbh-pcard-image-placeholder"
            aria-hidden="true"
          />
          <Link
            href={productHref}
            style={{
              position: "relative",
              zIndex: 2,
              display: "block",
              width: "100%",
              height: "100%",
            }}
          >
            <img
              ref={imageRef}
              src={product.listImage || product.gridImage || FALLBACK_IMAGE}
              alt={product.name}
              onError={handleImageError}
              onLoad={() => setImageReady(true)}
              style={{ opacity: imageReady ? 1 : 0 }}
            />
          </Link>
        </div>

        <div className="kbh-pcard-list-body">
          <div>
            <div className="kbh-pcard-list-top">
              <h2 className="kbh-pcard-list-title">
                <Link href={productHref}>{product.name}</Link>
              </h2>
              <div className="kbh-pcard-list-price">
                {formatPrice(product.price)}
              </div>
            </div>

            <p className="kbh-pcard-list-desc">{product.description}</p>
          </div>

          <div className="kbh-pcard-list-actions">
            <div className="kbh-qty-box">
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                className="kbh-qty-btn"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(event) =>
                  setQuantity(Math.max(1, Number(event.target.value) || 1))
                }
                aria-label={`${product.name} quantity`}
                className="kbh-qty-input"
              />
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                className="kbh-qty-btn"
                onClick={() => setQuantity((current) => current + 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAdd(quantity)}
              disabled={!product.available}
              className="kbh-add-btn"
            >
              <i className="fa-solid fa-plus" /> Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={`kbh-wish-btn-sm${wishlisted ? " active" : ""}`}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <i
                className={`${wishlisted ? "fa-solid" : "fa-regular"} fa-heart`}
              />
              {wishlisted ? "Wishlisted" : "Wishlist"}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="food-category-items-4 kbh-pcard-grid">
      <style jsx>{`
        .kbh-pcard-grid {
          position: relative;
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border-radius: 26px;
          border: 1px solid #eceae4;
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.04);
          height: 100%;
          overflow: hidden;
          padding: 8px 12px 0;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .kbh-pcard-grid:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.08);
        }

        .kbh-pcard-shape {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 0;
          pointer-events: none;
        }

        .kbh-pcard-shape :global(svg) {
          width: 100%;
          height: auto;
          display: block;
        }

        .kbh-pcard-actions {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 4;
          display: flex;
          flex-direction: column;
          gap: 8px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-6px);
          pointer-events: none;
          transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease;
        }

        .kbh-pcard-grid:hover .kbh-pcard-actions,
        .kbh-pcard-grid:focus-within .kbh-pcard-actions {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          pointer-events: auto;
        }

        @media (hover: none) {
          .kbh-pcard-actions {
            opacity: 1;
            visibility: visible;
            transform: none;
            pointer-events: auto;
          }
        }

        .kbh-circle-btn {
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease, background-color 0.2s ease,
            color 0.2s ease;
        }

        .kbh-circle-btn:hover {
          transform: scale(1.08);
        }

        .kbh-wish-circle {
          background: #ffffff;
          color: #6b7280;
        }

        .kbh-wish-circle.active {
          background: #fef2f2;
          color: #dc2626;
        }

        .kbh-cart-circle {
          background: #0f8f43;
          color: #ffffff;
        }

        .kbh-cart-circle:hover {
          background: #0c7336;
        }

        .kbh-pcard-thumb {
          position: relative;
          z-index: 2;
          width: calc(100% - 8px);
          max-width: none;
          aspect-ratio: 0.9;
          height: auto;
          margin: 10px auto 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .kbh-pcard-thumb img {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: transform 0.4s ease, opacity 0.2s ease;
        }

        .kbh-pcard-image-placeholder {
          position: absolute;
          inset: 0;
          z-index: 1;
          border-radius: inherit;
          background: linear-gradient(
            100deg,
            #eeece7 25%,
            #f8f7f4 45%,
            #eeece7 65%
          );
          background-size: 220% 100%;
          animation: kbh-pcard-image-shimmer 1.5s ease-in-out infinite;
        }

        @keyframes kbh-pcard-image-shimmer {
          to {
            background-position: -220% 0;
          }
        }

        .kbh-pcard-grid:hover .kbh-pcard-thumb img {
          transform: scale(1.06);
        }

        .kbh-pcard-content {
          position: relative;
          z-index: 2;
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: center;
          padding: 8px 20px 22px;
        }

        .kbh-pcard-title {
          margin: 0 0 8px;
          font-size: 18px;
          font-weight: 700;
          color: #111827;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .kbh-pcard-title a {
          color: inherit;
          text-decoration: none;
        }

        .kbh-pcard-title a:hover {
          color: #e64103;
        }

        .kbh-pcard-desc {
          margin: 0 0 16px;
          font-size: 13px;
          line-height: 1.5;
          color: #6b7280;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .kbh-pcard-price-wrap {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid #f1f0ec;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .kbh-pcard-price {
          font-size: 20px;
          font-weight: 800;
          color: #0f8f43;
        }
      `}</style>

      <div className="kbh-pcard-shape">{cardShape}</div>

      <div className="kbh-pcard-actions">
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`kbh-circle-btn kbh-wish-circle${wishlisted ? " active" : ""}`}
        >
          <i
            className={`${wishlisted ? "fa-solid" : "fa-regular"} fa-heart`}
            style={{ fontSize: "14px" }}
          />
        </button>

        <button
          type="button"
          onClick={handleCartClick}
          disabled={!product.available}
          aria-label={`Add ${product.name} to cart`}
          className="kbh-circle-btn kbh-cart-circle"
        >
          <i className="fa-solid fa-plus" style={{ fontSize: "14px" }} />
        </button>
      </div>

      <Link
        href={productHref}
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <div className="kbh-pcard-thumb">
          <span
            className="kbh-pcard-image-placeholder"
            aria-hidden="true"
          />
          <img
            ref={imageRef}
            src={product.gridImage || product.listImage || FALLBACK_IMAGE}
            alt={product.name}
            onError={handleImageError}
            onLoad={() => setImageReady(true)}
            className="kbh-pcard-img"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "10px",
              opacity: imageReady ? 1 : 0,
            }}
          />
        </div>

        <div className="kbh-pcard-content mt-5">
          <h2 className="kbh-pcard-title" title={product.name}>
            {product.name}
          </h2>

          <p className="kbh-pcard-desc">{product.description}</p>

          <div className="kbh-pcard-price-wrap">
            <span className="kbh-pcard-price">{formatPrice(product.price)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}