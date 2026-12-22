import Image from "next/image";
import Link from "next/link";
import cateringMenu from "@/data/catering-menu.json";
import OrderButtons from "../shop/OrderButtons";

type CateringMenuItem = (typeof cateringMenu.categories)[number]["items"][number];

type CateringDetailItem = CateringMenuItem & {
    categoryName: string;
    categorySlug: string;
    pricingModel: string;
};

const categoryImages: Record<string, string> = {
    curry: "/category/Curries & Bhuna-Photoroom.png",
    "biryani-and-rice": "/category/khacchi-biriyani-thumbs.jpeg",
    "kababs-and-sides": "/category/Kebab-&-Grill-Photoroom.png",
};

function getImage(item: CateringDetailItem) {
    if (item.image_url) return item.image_url;

    return (
        categoryImages[item.categorySlug] ??
        "/category/Curries & Bhuna-Photoroom.png"
    );
}

function formatLabel(value: string) {
    return value.replace(/_/g, " ");
}

export default function CateringDetailView({
    item,
    pairings,
}: {
    item: CateringDetailItem;
    pairings: CateringDetailItem[];
}) {
    const image = getImage(item);
    const lowestPrice = Math.min(...item.variants.map((variant) => variant.price));

    return (
        <section className="catering-detail-section">
            <style>{`
                .catering-detail-section {
                    --detail-accent: #e64103;
                    --detail-ink: #171923;
                    --detail-muted: #6b7280;
                    background: #f8f7f4;
                    padding: 72px 20px 88px;
                }

                .catering-detail-container {
                    width: 100%;
                    max-width: 1180px;
                    margin: 0 auto;
                }

                .catering-detail-main {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
                    align-items: start;
                    gap: clamp(32px, 5vw, 72px);
                }

                .catering-detail-photo {
                    position: relative;
                    display: grid;
                    min-height: 470px;
                    place-items: center;
                    overflow: hidden;
                    border: 1px solid #ece8df;
                    border-radius: 28px;
                    background:
                        radial-gradient(ellipse at 50% 42%, #fff 0%, #fbf8f0 54%, #f0eadc 100%);
                    box-shadow: 0 18px 48px rgb(34 25 12 / 8%);
                }

                .catering-detail-photo::after {
                    position: absolute;
                    right: 8%;
                    bottom: 7%;
                    left: 8%;
                    height: 24px;
                    border-radius: 50%;
                    background: rgb(71 49 18 / 15%);
                    filter: blur(15px);
                    content: "";
                }

                .catering-detail-image {
                    z-index: 1;
                    width: 88%;
                    height: 88%;
                    object-fit: contain;
                    filter: drop-shadow(0 20px 20px rgb(45 30 10 / 16%));
                }

                .catering-photo-badge {
                    position: absolute;
                    z-index: 2;
                    top: 20px;
                    left: 20px;
                    padding: 9px 14px;
                    border: 1px solid rgb(255 255 255 / 70%);
                    border-radius: 999px;
                    background: rgb(255 255 255 / 88%);
                    color: var(--detail-ink);
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    backdrop-filter: blur(10px);
                }

                .catering-photo-caption {
                    position: absolute;
                    z-index: 2;
                    right: 20px;
                    bottom: 20px;
                    left: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    color: #4b463d;
                    font-size: 12px;
                    font-weight: 700;
                }

                .catering-photo-caption span:last-child {
                    color: var(--detail-accent);
                }

                .catering-detail-info {
                    padding: 8px 0;
                }

                .catering-detail-eyebrow {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 20px;
                }

                .catering-detail-chip {
                    display: inline-flex;
                    align-items: center;
                    min-height: 30px;
                    padding: 0 12px;
                    border: 1px solid #f3d9cc;
                    border-radius: 999px;
                    background: #fff7f2;
                    color: var(--detail-accent);
                    font-size: 11px;
                    font-weight: 800;
                    text-decoration: none;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                }

                .catering-detail-chip.neutral {
                    border-color: #e9e7e1;
                    background: #fff;
                    color: #667085;
                }

                .catering-detail-title {
                    margin: 0;
                    color: var(--detail-ink);
                    font-size: clamp(34px, 4vw, 50px);
                    font-weight: 850;
                    letter-spacing: -0.045em;
                    line-height: 1.06;
                }

                .catering-detail-price {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: baseline;
                    gap: 9px;
                    margin: 18px 0 12px;
                }

                .catering-detail-price strong {
                    color: #138644;
                    font-size: 26px;
                    font-weight: 850;
                }

                .catering-detail-price span {
                    color: var(--detail-muted);
                    font-size: 13px;
                }

                .catering-detail-description {
                    max-width: 560px;
                    margin: 0 0 24px;
                    color: #687080;
                    font-size: 15px;
                    line-height: 1.8;
                }

                .dish-highlights {
                    padding: 20px;
                    border: 1px solid #eae7e0;
                    border-radius: 20px;
                    background: #fff;
                    box-shadow: 0 10px 32px rgb(31 28 20 / 5%);
                }

                .dish-highlights-heading {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 16px;
                }

                .dish-highlights-heading h2 {
                    margin: 0;
                    color: var(--detail-ink);
                    font-size: 17px;
                    font-weight: 800;
                }

                .dish-highlights-heading p {
                    margin: 4px 0 0;
                    color: var(--detail-muted);
                    font-size: 12px;
                }

                .dish-highlights-heading span {
                    flex: 0 0 auto;
                    padding: 6px 9px;
                    border-radius: 8px;
                    background: #f2fbf5;
                    color: #15803d;
                    font-size: 10px;
                    font-weight: 800;
                    text-transform: uppercase;
                }

                .catering-variant-grid {
                    display: grid;
                    grid-template-columns: repeat(
                        auto-fit,
                        minmax(min(100%, 145px), 1fr)
                    );
                    gap: 10px;
                }

                .catering-variant {
                    min-width: 0;
                    padding: 14px;
                    border: 1px solid #e9e6df;
                    border-radius: 14px;
                    background: #fcfbf9;
                    transition: border-color 180ms ease, transform 180ms ease,
                        box-shadow 180ms ease;
                }

                .catering-variant:hover {
                    transform: translateY(-2px);
                    border-color: #f1a17f;
                    box-shadow: 0 8px 20px rgb(230 65 3 / 8%);
                }

                .catering-variant-label {
                    display: block;
                    color: #333642;
                    font-size: 12px;
                    font-weight: 800;
                }

                .catering-variant-serves {
                    display: block;
                    min-height: 30px;
                    margin-top: 5px;
                    color: var(--detail-muted);
                    font-size: 11px;
                    line-height: 1.45;
                }

                .catering-variant-price {
                    display: block;
                    margin-top: 10px;
                    color: var(--detail-accent);
                    font-size: 19px;
                    font-weight: 850;
                }

                .dish-facts {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 9px;
                    margin-top: 12px;
                }

                .dish-fact {
                    min-width: 0;
                    padding: 11px 12px;
                    border-radius: 12px;
                    background: #f7f7f5;
                }

                .dish-fact dt {
                    margin-bottom: 4px;
                    color: #8a8d96;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                }

                .dish-fact dd {
                    overflow-wrap: anywhere;
                    margin: 0;
                    color: #343744;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: capitalize;
                }

                .catering-detail-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-top: 18px;
                }

                .catering-detail-button {
                    display: inline-flex;
                    min-height: 46px;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 0 20px;
                    border: 0;
                    border-radius: 12px;
                    background: var(--detail-accent);
                    box-shadow: 0 8px 18px rgb(230 65 3 / 18%);
                    color: #fff;
                    font-size: 13px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: transform 180ms ease, background 180ms ease;
                }

                .catering-detail-button:hover {
                    transform: translateY(-2px);
                    background: #c93802;
                    color: #fff;
                }

                .catering-detail-button.secondary {
                    border: 1px solid #e7e5df;
                    background: #fff;
                    box-shadow: none;
                    color: #3e414b;
                }

                .catering-detail-button.secondary:hover {
                    background: #f4f2ee;
                    color: #242630;
                }

                .catering-pairings {
                    margin-top: 64px;
                }

                .catering-pairings-heading {
                    display: flex;
                    align-items: end;
                    justify-content: space-between;
                    gap: 16px;
                    margin-bottom: 18px;
                }

                .catering-pairings-heading h2 {
                    margin: 0;
                    color: var(--detail-ink);
                    font-size: 24px;
                    font-weight: 850;
                    letter-spacing: -0.03em;
                }

                .catering-pairings-heading p {
                    margin: 5px 0 0;
                    color: var(--detail-muted);
                    font-size: 13px;
                }

                .catering-pairings-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 14px;
                }

                .catering-pairing-card {
                    padding: 18px;
                    border: 1px solid #eae7e0;
                    border-radius: 16px;
                    background: #fff;
                    color: inherit;
                    text-decoration: none;
                    transition: transform 180ms ease, box-shadow 180ms ease;
                }

                .catering-pairing-card:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 28px rgb(31 28 20 / 8%);
                }

                .catering-pairing-category {
                    color: var(--detail-accent);
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                }

                .catering-pairing-name {
                    display: block;
                    margin-top: 8px;
                    color: var(--detail-ink);
                    font-size: 16px;
                    font-weight: 800;
                }

                .catering-pairing-price {
                    display: block;
                    margin-top: 7px;
                    color: var(--detail-muted);
                    font-size: 12px;
                }

                @media (max-width: 820px) {
                    .catering-detail-section {
                        padding: 48px 18px 64px;
                    }

                    .catering-detail-main {
                        grid-template-columns: 1fr;
                        gap: 30px;
                    }

                    .catering-detail-photo {
                        min-height: min(72vw, 430px);
                    }

                    .catering-detail-info {
                        padding: 0;
                    }

                    .catering-pairings {
                        margin-top: 48px;
                    }
                }

                @media (max-width: 560px) {
                    .catering-detail-section {
                        padding: 32px 14px 48px;
                    }

                    .catering-detail-photo {
                        min-height: 310px;
                        border-radius: 21px;
                    }

                    .catering-detail-title {
                        font-size: 36px;
                    }

                    .dish-highlights {
                        padding: 15px;
                    }

                    .catering-variant {
                        padding: 12px;
                    }

                    .catering-pairings-grid {
                        grid-template-columns: 1fr;
                    }

                    .catering-pairings-heading {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .catering-detail-actions {
                        display: grid;
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

            <div className="catering-detail-container">
                <div className="catering-detail-main">
                    <div className="catering-detail-gallery">
                        <div className="catering-detail-photo">
                            <Image
                                src={image}
                                alt={item.name}
                                fill
                                priority
                                sizes="(max-width: 820px) 100vw, 50vw"
                                className="catering-detail-image"
                            />
                            <span className="catering-photo-badge">
                                {item.is_signature ? "Signature dish" : "Made for sharing"}
                            </span>
                            <div className="catering-photo-caption">
                                <span>{item.categoryName} · Catering menu</span>
                                <span>{item.available ? "Available to order" : "Currently unavailable"}</span>
                            </div>
                        </div>
                    </div>

                    <div className="catering-detail-info">
                        <div className="catering-detail-eyebrow">
                            <Link
                                href={`/catering?category=${item.categorySlug}`}
                                className="catering-detail-chip"
                            >
                                {item.categoryName}
                            </Link>
                            <span className="catering-detail-chip neutral">
                                SKU {item.sku}
                            </span>
                            {item.is_popular && (
                                <span className="catering-detail-chip neutral">
                                    Customer favorite
                                </span>
                            )}
                        </div>

                        <h1 className="catering-detail-title">{item.name}</h1>
                        <div className="catering-detail-price">
                            <strong>
                                From $
                                {lowestPrice.toLocaleString("en-US", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                })}
                            </strong>
                            <span>Choose a tray size below</span>
                        </div>
                        <p className="catering-detail-description">{item.description}</p>

                        <section className="dish-highlights" aria-labelledby="dish-highlights-title">
                            <div className="dish-highlights-heading">
                                <div>
                                    <h2 id="dish-highlights-title">Dish Highlights</h2>
                                    <p>Available catering sizes and serving estimates</p>
                                </div>
                                <span>{item.available ? "Available" : "Unavailable"}</span>
                            </div>

                            <div className="catering-variant-grid">
                                {item.variants.map((variant) => (
                                    <div className="catering-variant" key={variant.sku}>
                                        <span className="catering-variant-label">
                                            {variant.label}
                                        </span>
                                        <span className="catering-variant-serves">
                                            {"serves_min" in variant && "serves_max" in variant
                                                ? `Serves ${variant.serves_min}–${variant.serves_max} guests`
                                                : variant.min_order_qty
                                                    ? `Minimum order: ${variant.min_order_qty}`
                                                    : "Per piece"}
                                        </span>
                                        <span className="catering-variant-price">
                                            {variant.formatted_price}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            {/* 
                            <dl className="dish-facts">
                                <div className="dish-fact">
                                    <dt>Protein</dt>
                                    <dd>{formatLabel(item.protein_type)}</dd>
                                </div>
                                <div className="dish-fact">
                                    <dt>Spice level</dt>
                                    <dd>{formatLabel(item.spice_level)}</dd>
                                </div>
                                <div className="dish-fact">
                                    <dt>Dietary</dt>
                                    <dd>
                                        {item.dietary_tags.length
                                            ? item.dietary_tags.map(formatLabel).join(", ")
                                            : "Not specified"}
                                    </dd>
                                </div>
                                <div className="dish-fact">
                                    <dt>Allergens</dt>
                                    <dd>
                                        {item.allergens.length
                                            ? item.allergens.map(formatLabel).join(", ")
                                            : "None listed"}
                                    </dd>
                                </div>
                            </dl> */}
                        </section>

                        <div className="catering-detail-actions">
                            <OrderButtons />
                        </div>
                    </div>
                </div>

                {pairings.length > 0 && (
                    <section className="catering-pairings" aria-labelledby="pairings-title">
                        <div className="catering-pairings-heading">
                            <div>
                                <h2 id="pairings-title">Complete your catering table</h2>
                                <p>Popular dishes that pair well with {item.name}.</p>
                            </div>
                        </div>
                        <div className="catering-pairings-grid">
                            {pairings.map((pairing) => (
                                <Link
                                    key={pairing.id}
                                    href={`/catering/${pairing.slug}`}
                                    className="catering-pairing-card"
                                >
                                    <span className="catering-pairing-category">
                                        {pairing.categoryName}
                                    </span>
                                    <span className="catering-pairing-name">
                                        {pairing.name}
                                    </span>
                                    <span className="catering-pairing-price">
                                        From{" "}
                                        {
                                            pairing.variants[pairing.variants.length - 1]
                                                ?.formatted_price
                                        }
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </section>
    );
}
