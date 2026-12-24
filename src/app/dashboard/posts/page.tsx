import { CreatePostForm } from "@/components/forms/create-post-form";
import { getPublishedPosts } from "@/lib/posts-store";

export default async function PostsPage() {
  const posts = await getPublishedPosts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-3 text-3xl font-bold">Manage Posts</h1>

      <p className="mb-8 text-gray-600">Create and publish new blog posts.</p>

      <CreatePostForm initialPosts={posts} />
    </main>
  );
}
