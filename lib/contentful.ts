import { createClient } from "contentful";
import type { PageSkeleton } from "@/types/contentful";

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
