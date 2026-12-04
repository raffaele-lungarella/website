import type { CalendarDate } from "./utils/calendar-date.ts";

export type PageMetadata = {
  title: string;
  description?: string;
  type?: "website" | "article";
  robots?: "index, follow" | "noindex, nofollow";
  publicationDate?: CalendarDate;
  modificationDate?: CalendarDate;
};
