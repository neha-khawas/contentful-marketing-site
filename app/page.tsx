import { getPageBySlug } from "@/lib/contentful";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default async function Home() {
  const page = await getPageBySlug("home");

  if (!page) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-zinc-500">No page found. Create a &quot;home&quot; page in Contentful.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-8">
        {page.fields.title as string}
      </h1>
      <div className="prose prose-zinc max-w-none">
        {documentToReactComponents(page.fields.body as any)}
      </div>
    </main>
  );
}
