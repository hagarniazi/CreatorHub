import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-7xl font-bold text-slate-900 mb-4">404</h1>

      <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>

      <p className="text-slate-600 mb-8">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700"
      >
        Back to Home
      </Link>
    </section>
  );
}
