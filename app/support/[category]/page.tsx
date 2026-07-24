import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupportCategoryBySlug, getArticlesByCategory } from "@/lib/contentful";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = await getSupportCategoryBySlug(categorySlug);
  if (!category) notFound();

  const articles = await getArticlesByCategory(category.sys.id);

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/support" className="text-sm text-zinc-500 hover:text-zinc-900 mb-8 inline-block">
        ← Back to Support
      </Link>
      <h1 className="text-4xl font-bold text-zinc-900 mb-4">
        {category.fields.title as string}
      </h1>
      {category.fields.description && (
        <p className="text-zinc-500 mb-12 text-lg">{category.fields.description as string}</p>
      )}
      <ul className="divide-y divide-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
        {articles.map((article) => (
          <li key={article.sys.id}>
            <Link
              href={`/support/${categorySlug}/${article.fields.slug}`}
              className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 transition-colors"
            >
              <span className="text-zinc-900 font-medium">{article.fields.title as string}</span>
              <span className="text-zinc-400">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
