import type { Entry, EntryFieldTypes } from "contentful";

export interface PageSkeleton {
  contentTypeId: "page";
  fields: {
    title: EntryFieldTypes.Text;
    slug: EntryFieldTypes.Text;
    body: EntryFieldTypes.RichText;
  };
}

export type PageEntry = Entry<PageSkeleton>;
