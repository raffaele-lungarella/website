import type { CalendarDate } from "./utils/calendar-date.ts";

export type PageMetadata = {
  title: string;
  description?: string;
  canonicalURL?: string | URL;
  socialImage?: string | URL;
  type?: "website" | "article";
  robots?: "index, follow" | "noindex, nofollow";
  publicationDate?: CalendarDate;
  modificationDate?: CalendarDate;
};
