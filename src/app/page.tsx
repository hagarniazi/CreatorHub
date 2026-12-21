import Link from "next/link";

export default function HomePage() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold text-slate-900 mb-6">
        Welcome to CreatorHub
      </h1>

      <p className="text-lg text-slate-600 max-w-2xl mb-8">
        A place where creators share their ideas, stories, and creativity with
        the world.
      </p>

      <div className="flex gap-4">
        <Link
          href="/about"
          className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700"
        >
          About Us
        </Link>

        <Link
          href="/blog/first-post"
          className="border border-slate-900 px-6 py-3 rounded-lg hover:bg-slate-100"
        >
          Read Blog
        </Link>
      </div>
    </section>
  );
}
