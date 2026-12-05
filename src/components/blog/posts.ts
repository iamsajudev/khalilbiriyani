export type BlogPost = {
  image: string;
  title: string;
  excerpt: string;
  date: string;
  comments: string;
  categories: string[];
  tags: string[];
};

export type BlogFilters = {
  search: string;
  category: string | null;
  tag: string | null;
};

export const standardPosts: BlogPost[] = [
  {
    image: "/assets/img/inner/news/blog-post-1.jpg",
    title: "There are many variations of Foods are available",
    excerpt:
      "Pellentesque egestas rutrum nibh facilisis ultrices. Phasellus in magna ut orci malesuada the sollicitudin. Aenean faucibus scelerisque convallis. Quisque interdum mauris id nunc molestie tincidunt erat gravida. Nullam dui libero, mollis ac quam et, venenatis.",
    date: "11 March 2025",
    comments: "19 Comments",
    categories: ["Breakfast", "Restaurant"],
    tags: ["Cheese", "Cocktail", "Drink"],
  },
  {
    image: "/assets/img/inner/news/blog-post-2.jpg",
    title: "There are many Bad Effect Of junk food Restaurant",
    excerpt:
      "Pellentesque egestas rutrum nibh facilisis ultrices. Phasellus in magna ut orci malesuada the sollicitudin. Aenean faucibus scelerisque convallis. Quisque interdum mauris id nunc molestie tincidunt erat gravida. Nullam dui libero, mollis ac quam et, venenatis.",
    date: "11 March 2025",
    comments: "19 Comments",
    categories: ["Dinner", "Fast Food"],
    tags: ["Pizza", "Non Veg"],
  },
  {
    image: "/assets/img/inner/news/blog-post-3.jpg",
    title: "Avoid Health Risk Food Endure High Availability",
    excerpt:
      "Pellentesque egestas rutrum nibh facilisis ultrices. Phasellus in magna ut orci malesuada the sollicitudin. Aenean faucibus scelerisque convallis. Quisque interdum mauris id nunc molestie tincidunt erat gravida. Nullam dui libero, mollis ac quam et, venenatis.",
    date: "11 March 2025",
    comments: "19 Comments",
    categories: ["Launch", "Ice cream"],
    tags: ["Uncategorized", "Ice cream", "Coffee"],
  },
];

export const gridPosts = [
  {
    image: "news-1.jpg",
    day: "25",
    month: "Sep",
    title: "Meet Success the Cale Smashing Book By Addy Osmania",
    delay: ".3s",
  },
  {
    image: "news-2.jpg",
    day: "27",
    month: "Sep",
    title: "Best Fast Food Recipes You Can Easily Make at Home",
    delay: ".5s",
  },
  {
    image: "news-3.jpg",
    day: "29",
    month: "Sep",
    title: "Fast Food Trends That Are Changing the Way We Eat",
    delay: ".7s",
  },
  {
    image: "news-4.jpg",
    day: "11",
    month: "Sep",
    title: "In Fast Food Really Getting Healthier? What You Need Know",
    delay: ".3s",
  },
  {
    image: "news-5.jpg",
    day: "27",
    month: "Sep",
    title: "Best Fast Food Recipes You Can Easily Make at Home",
    delay: ".5s",
  },
  {
    image: "news-6.jpg",
    day: "29",
    month: "Sep",
    title: "Fast Food Trends That Are Changing the Way We Eat",
    delay: ".7s",
  },
];

export const blogCategories = [
  ["Breakfast", "08"],
  ["Restaurant", "02"],
  ["Dinner", "10"],
  ["Fast Food", "15"],
  ["Launch", "12"],
  ["Ice cream", "07"],
] as const;

export const blogTags = [
  "Cheese",
  "Cocktail",
  "Drink",
  "Uncategorized",
  "Pizza",
  "Non Veg",
  "Ice cream",
  "Coffee",
];

export const recentPosts = [
  {
    image: "/assets/img/inner/news/post-01.jpg",
    title: ["Avoid Health Risk Food", "Endure High Availability"],
    date: "March 26, 2025",
    href: "/blog-details",
    categories: ["Launch", "Fast Food"],
    tags: ["Uncategorized", "Ice cream", "Coffee"],
  },
  {
    image: "/assets/img/inner/news/post-02.jpg",
    title: ["Tacking the Condition of", "Your Fresh Mind"],
    date: "March 26, 2025",
    href: "/news-details",
    categories: ["Breakfast", "Restaurant"],
    tags: ["Cheese", "Cocktail", "Drink"],
  },
  {
    image: "/assets/img/inner/news/post-03.jpg",
    title: ["What’s the Holding Back", "the Food Solution"],
    date: "March 26, 2025",
    href: "/news-details",
    categories: ["Dinner", "Fast Food"],
    tags: ["Pizza", "Non Veg"],
  },
];

export function matchesBlogFilters(
  post: Pick<BlogPost, "title" | "excerpt" | "categories" | "tags">,
  filters: BlogFilters,
) {
  const search = filters.search.trim().toLocaleLowerCase();
  const searchableText = `${post.title} ${post.excerpt}`.toLocaleLowerCase();

  return (
    (!search || searchableText.includes(search)) &&
    (!filters.category || post.categories.includes(filters.category)) &&
    (!filters.tag || post.tags.includes(filters.tag))
  );
}
