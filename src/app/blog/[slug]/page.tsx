type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Blog Article</h1>

      <p className="text-xl text-slate-600">Article Slug: {slug}</p>
    </section>
  );
}
