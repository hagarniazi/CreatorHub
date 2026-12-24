import { getPostFeed } from "@/lib/posts";
import { getUserStats } from "@/lib/dashboard";

export default async function DashboardPage() {
  const [stats, posts] = await Promise.all([getUserStats(), getPostFeed()]);

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Dashboard Overview</h1>

      <p className="mb-8 text-slate-600">
        Welcome to your CreatorHub dashboard.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border p-5">
          <h2 className="text-sm text-slate-500">Total Posts</h2>
          <p className="mt-2 text-2xl font-bold">{stats.totalPosts}</p>
        </div>

        <div className="rounded-xl border p-5">
          <h2 className="text-sm text-slate-500">Total Views</h2>
          <p className="mt-2 text-2xl font-bold">{stats.totalViews}</p>
        </div>

        <div className="rounded-xl border p-5">
          <h2 className="text-sm text-slate-500">Total Comments</h2>
          <p className="mt-2 text-2xl font-bold">{stats.totalComments}</p>
        </div>

        <div className="rounded-xl border p-5">
          <h2 className="text-sm text-slate-500">Total Creators</h2>
          <p className="mt-2 text-2xl font-bold">{stats.totalCreators}</p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Recent Posts</h2>

        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="rounded-lg border p-4">
              <h3 className="font-semibold">{post.title}</h3>
              <p className="mt-1 text-sm text-slate-500">By {post.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
