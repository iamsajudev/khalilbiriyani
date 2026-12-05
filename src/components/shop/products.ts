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
  tags: string[];
};

const cardDescription =
  "Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.";
const listDescription =
  "Enjoy freshly prepared meals and signature flavors at KhalilBiriyani. Delectus error inventore aspernatur nisi qui. Distinctio deleniti eligendi esse est neque rerum minus. Consequatur iure voluptatem autem cupiditate.";

export const catalogProducts: CatalogProduct[] = [
  {
    id: "classic-beef-hotdog",
    name: "Classic Beef Hotdog",
    price: 12.99,
    image: "/assets/img/home-4/food-7.png",
    gridImage: "/assets/img/home-4/food-7.png",
    listImage: "/assets/img/inner/shop-1.png",
    description: cardDescription,
    category: "Uncategorized",
    tags: ["hotdog", "beef", "classic"],
  },
  {
    id: "crispy-onion-rings",
    name: "Crispy Onion Rings",
    price: 6.99,
    image: "/assets/img/home-4/food-8.png",
    gridImage: "/assets/img/home-4/food-8.png",
    listImage: "/assets/img/inner/shop-2.png",
    description: cardDescription,
    category: "Uncategorized",
    tags: ["onion rings", "french fries", "sides"],
  },
  {
    id: "cheesy-beef-nachos",
    name: "Cheesy Beef Nachos",
    price: 25.99,
    image: "/assets/img/home-4/food-9.png",
    gridImage: "/assets/img/home-4/food-9.png",
    listImage: "/assets/img/inner/shop-3.png",
    description: cardDescription,
    category: "Uncategorized",
    tags: ["nachos", "beef", "sides"],
  },
  {
    id: "crispy-chicken-burger",
    name: "Crispy Chicken Burger",
    price: 13.99,
    image: "/assets/img/home-4/food-10.png",
    gridImage: "/assets/img/home-4/food-10.png",
    listImage: "/assets/img/inner/shop-4.png",
    description: cardDescription,
    category: "Burger",
    tags: ["chicken", "burger"],
  },
  {
    id: "double-cheese-pizza",
    name: "Double Cheese Pizza",
    price: 15.99,
    image: "/assets/img/home-4/food-11.png",
    gridImage: "/assets/img/home-4/food-11.png",
    listImage: "/assets/img/inner/shop-5.png",
    description: cardDescription,
    category: "Pizza",
    tags: ["cheese", "pizza"],
  },
  {
    id: "pepperoni-calzone",
    name: "Pepperoni Calzone",
    price: 9.99,
    image: "/assets/img/home-4/food-12.png",
    gridImage: "/assets/img/home-4/food-12.png",
    listImage: "/assets/img/inner/shop-6.png",
    description: cardDescription,
    category: "Pizza",
    tags: ["pepperoni", "calzone", "pizza"],
  },
  {
    id: "spicy-beef-burrito",
    name: "Spicy Beef Burrito",
    price: 7.99,
    image: "/assets/img/home-4/food-13.png",
    gridImage: "/assets/img/home-4/food-13.png",
    listImage: "/assets/img/inner/shop-7.png",
    description: cardDescription,
    category: "Burrito",
    tags: ["beef", "burrito"],
  },
  {
    id: "bbq-chicken-wings",
    name: "BBQ Chicken Wings",
    price: 9.99,
    image: "/assets/img/home-4/food-14.png",
    gridImage: "/assets/img/home-4/food-14.png",
    listImage: "/assets/img/inner/shop-8.png",
    description: cardDescription,
    category: "Uncategorized",
    tags: ["chicken", "wings", "bbq"],
  },
  {
    id: "double-cheese-burger",
    name: "Double Cheese Burger",
    price: 15.99,
    image: "/assets/img/home-4/food-15.png",
    gridImage: "/assets/img/home-4/food-15.png",
    listImage: "/assets/img/inner/shop-10.png",
    description: cardDescription,
    category: "Burger",
    tags: ["cheese", "burger"],
  },
  {
    id: "pepperoni-pizza",
    name: "Pepperoni Pizza",
    price: 9.99,
    image: "/assets/img/home-4/food-16.png",
    gridImage: "/assets/img/home-4/food-16.png",
    listImage: "/assets/img/inner/shop-9.png",
    description: cardDescription,
    category: "Pizza",
    tags: ["pepperoni", "pizza"],
  },
  {
    id: "black-hum-burger",
    name: "Black Hum Burger",
    price: 7.99,
    image: "/assets/img/home-4/food-17.png",
    gridImage: "/assets/img/home-4/food-17.png",
    listImage: "/assets/img/inner/shop-6.png",
    description: cardDescription,
    category: "Burger",
    tags: ["beef", "burger"],
  },
  {
    id: "special-biryani",
    name: "Special Biryani",
    price: 9.99,
    image: "/assets/img/home-4/food-18.png",
    gridImage: "/assets/img/home-4/food-18.png",
    listImage: "/assets/img/inner/shop-10.png",
    description: cardDescription,
    category: "Uncategorized",
    tags: ["biryani", "rice"],
  },
];

export const listProducts = [
  catalogProducts[0],
  catalogProducts[1],
  catalogProducts[2],
  catalogProducts[3],
  catalogProducts[4],
  catalogProducts[10],
  {
    ...catalogProducts[6],
    name: "Spicy Beef Salad",
    listImage: "/assets/img/inner/shop-7.png",
    price: 12.99,
    image: "/assets/img/inner/shop-7.png",
    category: "Uncategorized",
    tags: ["salad", "beef"],
  },
  catalogProducts[7],
  catalogProducts[9],
  catalogProducts[8],
].map((product) => ({
  ...product,
  description: listDescription,
  price: 12.99,
}));

export const cartSeed: Array<{ product: ShopProduct; quantity: number }> = [
  {
    product: {
      id: "fresh-cream",
      name: "Fresh Cream",
      price: 12.4,
      image: "/assets/img/inner-page/shop/shop-cart-01.png",
    },
    quantity: 1,
  },
  {
    product: {
      id: "shopping-bag",
      name: "Shopping Bag",
      price: 25.5,
      image: "/assets/img/inner-page/shop/shop-cart-02.png",
    },
    quantity: 1,
  },
];

export const wishlistSeed: ShopProduct[] = [
  {
    id: "fresh-cream-wishlist",
    name: "Fresh Cream",
    price: 15.4,
    image: "/assets/img/inner-page/shop/shop-cart-01.png",
  },
  {
    id: "shopping-bag-wishlist",
    name: "Shopping Bag",
    price: 25.5,
    image: "/assets/img/inner-page/shop/shop-cart-02.png",
  },
  {
    id: "siganil-wishlist",
    name: "Siganil",
    price: 35.5,
    image: "/assets/img/inner-page/shop/shop-cart-03.png",
  },
];

export const formatPrice = (price: number) => `$${price.toFixed(2)} USD`;
