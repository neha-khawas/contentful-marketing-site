import type { Entry, EntryFieldTypes, EntrySkeletonType } from "contentful";

export interface PageSkeleton {
  contentTypeId: "page";
  fields: {
    title: EntryFieldTypes.Text;
    slug: EntryFieldTypes.Text;
    body: EntryFieldTypes.RichText;
  };
}

export type PageEntry = Entry<PageSkeleton>;

export interface SupportCategorySkeleton {
  contentTypeId: "supportCategory";
  fields: {
    title: EntryFieldTypes.Text;
    slug: EntryFieldTypes.Text;
    description: EntryFieldTypes.Text;
  };
}

export type SupportCategoryEntry = Entry<SupportCategorySkeleton>;

export interface SupportArticleSkeleton {
  contentTypeId: "supportArticle";
  fields: {
    title: EntryFieldTypes.Text;
    slug: EntryFieldTypes.Text;
    body: EntryFieldTypes.RichText;
    category: EntryFieldTypes.EntryLink<SupportCategorySkeleton>;
  };
}

export type SupportArticleEntry = Entry<SupportArticleSkeleton>;
