import Link from "next/link";
import { getAllSupportCategories } from "@/lib/contentful";

export default async function SupportPage() {
  const categories = await getAllSupportCategories();

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-zinc-900 mb-4">Support Center</h1>
      <p className="text-zinc-500 mb-12 text-lg">Browse our knowledge base to find answers.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {categories.map((category) => (
          <Link
            key={category.sys.id}
            href={`/support/${category.fields.slug}`}
            className="block p-6 border border-zinc-200 rounded-xl hover:border-zinc-400 hover:shadow-sm transition-all"
          >
            <h2 className="text-xl font-semibold text-zinc-900 mb-2">
              {category.fields.title as string}
            </h2>
            {category.fields.description && (
              <p className="text-zinc-500 text-sm">{category.fields.description as string}</p>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}
