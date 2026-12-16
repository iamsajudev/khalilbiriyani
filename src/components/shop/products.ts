export type ShopProduct = {
  id: string;
  productId?: string;
  variantId?: number;
  name: string;
  price: number;
  image: string;
};

export type ProductVariant = {
  id: number;
  sku: string;
  price: number;
  inStock: boolean;
  attributes: Array<{ name: string; value: string }>;
};

export type CatalogProduct = ShopProduct & {
  gridImage: string;
  listImage: string;
  description: string;
  category: string;
  categoryId: string;
  brandId: string;
  brandName: string;
  sku: string;
  officialUrl: string;
  tags: string[];
  featured: boolean;
  available: boolean;
  variants: ProductVariant[];
};

export type ShopCategory = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

export type ShopBrand = {
  id: string;
  slug: string;
  name: string;
};

const fallbackImage = "/logo-main.svg";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

function toUsdAmount(value: unknown): number {
  const amount = typeof value === "number" ? value : Number(value);
  return Number.isFinite(amount) ? amount : 0;
}

function getVariantPrice(variant: Record<string, unknown>) {
  return toUsdAmount(
    variant.effective_price_minor ??
    variant.sale_price_minor ??
    variant.regular_price_minor ??
    variant.price_minor ??
    variant.price,
  );
}

export function mapApiProduct(
  input: unknown,
  categories: ShopCategory[] = [],
): CatalogProduct {
  const product = record(input);
  const variants = Array.isArray(product.variants)
    ? product.variants.map(record)
    : [];
  const firstVariant = variants[0] ?? {};
  const productId = String(product.id ?? "");
  const slug = String(product.slug ?? product.id ?? "");
  const primaryImage = record(product.primary_image);
  const gallery = Array.isArray(product.gallery) ? record(product.gallery[0]) : {};
  const image = String(
    firstVariant.image_url ??
    primaryImage.url ??
    gallery.url ??
    product.image_url ??
    product.image ??
    fallbackImage,
  );
  const productCategories = Array.isArray(product.categories)
    ? product.categories.map(record)
    : [];
  const categoryId = String(
    product.primary_category_id ??
    product.category_id ??
    productCategories[0]?.id ??
    "",
  );
  const category =
    productCategories.find((item) => String(item.id) === categoryId) ??
    categories.find((item) => item.id === categoryId) ??
    record(product.category);
  const brand = record(product.brand);
  const rawTags = Array.isArray(product.tags)
    ? product.tags
    : Array.isArray(product.badges)
      ? product.badges
      : [];
  const mappedVariants: ProductVariant[] = variants
    .filter((variant) => typeof variant.id === "number")
    .map((variant) => ({
      id: variant.id as number,
      sku: String(variant.sku ?? ""),
      price: getVariantPrice(variant),
      inStock: Boolean(variant.in_stock ?? true),
      attributes: Array.isArray(variant.attributes)
        ? variant.attributes.map((attribute) => {
          const item = record(attribute);
          return {
            name: String(item.name ?? item.attribute ?? ""),
            value: String(item.value ?? item.label ?? ""),
          };
        })
        : [],
    }));

  return {
    id: slug,
    productId,
    variantId: mappedVariants[0]?.id,
    name: String(product.name ?? product.title ?? "Product"),
    price:
      mappedVariants[0]?.price ??
      toUsdAmount(
        product.effective_price_minor ??
        product.price_minor ??
        product.price,
      ),
    image,
    gridImage: image,
    listImage: image,
    description: String(product.short_description ?? product.description ?? ""),
    category: String(category.name ?? "Menu"),
    categoryId,
    brandId: String(brand.id ?? product.brand_id ?? ""),
    brandName: String(brand.name ?? ""),
    sku: String(firstVariant.sku ?? product.sku ?? ""),
    officialUrl: `/shop-details?product=${encodeURIComponent(slug)}`,
    tags: rawTags.map((tag) => {
      const item = record(tag);
      return String(typeof tag === "string" ? tag : item.name ?? item.label ?? "");
    }),
    featured: Boolean(product.is_featured ?? product.featured),
    available: mappedVariants.some((variant) => variant.inStock),
    variants: mappedVariants,
  };
}

export const categories: ShopCategory[] = [];
export const brands: ShopBrand[] = [];
export const catalogProducts: CatalogProduct[] = [];
export const listProducts = catalogProducts;
export const cartSeed: Array<{ product: ShopProduct; quantity: number }> = [];
export const wishlistSeed: ShopProduct[] = [];

export const formatPrice = (price: number, currencyCode = "USD") => {
  const safePrice = Number.isFinite(price) ? price : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safePrice);
};