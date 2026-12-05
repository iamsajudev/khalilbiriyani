import mockData from "@/data/mock-data.json";

export type ShopProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type CatalogProduct = ShopProduct & {
  gridImage: string;
  listImage: string;
  description: string;
  category: string;
  categoryId: string;
  brandId: string;
  sku: string;
  officialUrl: string;
  tags: string[];
  featured: boolean;
};

const categoryNames = new Map(
  mockData.categories.map((category) => [category.id, category.name]),
);
const fallbackImage = "/assets/img/logo/khalilbiriyani.svg";

export const categories = mockData.categories;
export const brands = mockData.brands;
export const catalogProducts: CatalogProduct[] = mockData.products.map(
  (product) => ({
    ...product,
    image: product.image || fallbackImage,
    gridImage: product.image || fallbackImage,
    listImage: product.image || fallbackImage,
    category: categoryNames.get(product.categoryId) ?? product.categoryId,
  }),
);
export const listProducts = catalogProducts;
export const cartSeed: Array<{ product: ShopProduct; quantity: number }> = [];
export const wishlistSeed: ShopProduct[] = [];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
