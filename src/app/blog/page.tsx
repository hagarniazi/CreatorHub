import { getPostFeed, getFeaturedCreators } from "@/lib/posts";

export default async function BlogPage() {
  const [posts, creators] = await Promise.all([
    getPostFeed(),
    getFeaturedCreators(),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">CreatorHub Blog</h1>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="rounded-xl border p-6 shadow-sm">
            <p className="mb-2 text-sm text-blue-600">{post.category}</p>
            <h2 className="mb-3 text-xl font-semibold">{post.title}</h2>
            <p className="mb-4 text-gray-600">{post.excerpt}</p>
            <p className="text-sm">By {post.author}</p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">Featured Creators</h2>

        <div className="grid gap-4 md:grid-cols-3">
          {creators.map((creator) => (
            <div key={creator.id} className="rounded-xl border p-4">
              <h3 className="font-semibold">{creator.name}</h3>
              <p className="text-sm text-gray-600">{creator.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
