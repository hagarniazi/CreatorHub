import { getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-[70vh] px-6 py-16">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm text-blue-600">{post.category}</p>

        <h1 className="mb-6 text-4xl font-bold text-slate-900">{post.title}</h1>

        <p className="mb-6 text-lg text-slate-600">{post.excerpt}</p>

        <p className="text-sm text-slate-500">Written by {post.author}</p>
      </article>
    </main>
  );
}
