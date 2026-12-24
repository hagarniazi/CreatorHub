import { cacheLife, cacheTag } from "next/cache";

const MOCK_POSTS = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "Learn the basics of building modern web applications with Next.js.",
    author: "Hagar",
    category: "Development",
  },
  {
    id: 2,
    slug: "understanding-react-server-components",
    title: "Understanding React Server Components",
    excerpt:
      "Explore how Server Components improve performance in React applications.",
    author: "Ahmed",
    category: "React",
  },
  {
    id: 3,
    slug: "web-development-best-practices",
    title: "Web Development Best Practices",
    excerpt:
      "Discover useful practices for writing clean and maintainable code.",
    author: "Mona",
    category: "Web Development",
  },
];

const MOCK_CREATORS = [
  { id: 1, name: "Hagar", role: "Frontend Developer" },
  { id: 2, name: "Ahmed", role: "Full-Stack Developer" },
  { id: 3, name: "Mona", role: "UI/UX Designer" },
];

export async function getPostFeed() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  await new Promise((resolve) => setTimeout(resolve, 800));

  return MOCK_POSTS;
}

export async function getFeaturedCreators() {
  "use cache";
  cacheLife("creators");
  cacheTag("creators");

  return MOCK_CREATORS;
}

export async function getPostBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  cacheTag(`post-${slug}`);

  return MOCK_POSTS.find((post) => post.slug === slug);
}
