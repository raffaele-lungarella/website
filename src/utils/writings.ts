import { getCollection } from "astro:content";

export async function getWritings() {
  return (await getCollection("writings"))
    .filter((post) => import.meta.env.DEV || !post.data.draft)
    .sort((a, b) => b.data.pubDate.localeCompare(a.data.pubDate));
}
