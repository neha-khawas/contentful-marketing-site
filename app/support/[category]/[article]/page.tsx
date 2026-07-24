import Link from "next/link";
import { notFound } from "next/navigation";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { getSupportArticleBySlug, getSupportCategoryBySlug } from "@/lib/contentful";
import type { SupportCategoryEntry } from "@/types/contentful";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; article: string }>;
}) {
  const { category: categorySlug, article: articleSlug } = await params;
  const article = await getSupportArticleBySlug(articleSlug);
  if (!article) notFound();

  const category = article.fields.category as SupportCategoryEntry;

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <div className="flex gap-2 text-sm text-zinc-500 mb-8">
        <Link href="/support" className="hover:text-zinc-900">Support</Link>
        <span>/</span>
        <Link href={`/support/${categorySlug}`} className="hover:text-zinc-900">
          {category?.fields?.title as string}
        </Link>
      </div>
      <h1 className="text-4xl font-bold text-zinc-900 mb-10">
        {article.fields.title as string}
      </h1>
      <div className="prose prose-zinc max-w-none">
        {documentToReactComponents(article.fields.body as any)}
      </div>
    </main>
  );
}
