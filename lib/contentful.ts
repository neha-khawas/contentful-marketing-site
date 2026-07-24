import { createClient } from "contentful";
import type { PageSkeleton, SupportCategorySkeleton, SupportArticleSkeleton } from "@/types/contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

const previewClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN!,
  host: "preview.contentful.com",
});

export function getClient(preview = false) {
  return preview ? previewClient : client;
}

export async function getPageBySlug(slug: string, preview = false) {
  const entries = await getClient(preview).getEntries<PageSkeleton>({
    content_type: "page",
    "fields.slug": slug,
    limit: 1,
  });
  return entries.items[0] ?? null;
}

export async function getAllSupportCategories(preview = false) {
  const entries = await getClient(preview).getEntries<SupportCategorySkeleton>({
    content_type: "supportCategory",
    order: ["fields.title"],
  });
  return entries.items;
}

export async function getSupportCategoryBySlug(slug: string, preview = false) {
  const entries = await getClient(preview).getEntries<SupportCategorySkeleton>({
    content_type: "supportCategory",
    "fields.slug": slug,
    limit: 1,
  });
  return entries.items[0] ?? null;
}

export async function getArticlesByCategory(categoryId: string, preview = false) {
  const entries = await getClient(preview).getEntries<SupportArticleSkeleton>({
    content_type: "supportArticle",
    "fields.category.sys.id": categoryId,
    order: ["fields.title"],
  });
  return entries.items;
}

export async function getSupportArticleBySlug(slug: string, preview = false) {
  const entries = await getClient(preview).getEntries<SupportArticleSkeleton>({
    content_type: "supportArticle",
    "fields.slug": slug,
    include: 2,
    limit: 1,
  });
  return entries.items[0] ?? null;
}
