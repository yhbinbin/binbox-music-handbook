import { getCollection } from "astro:content";

export async function publishedArticles() {
  const articles = await getCollection(
    "articles",
    ({ data }) => data.status === "published",
  );
  return articles.sort((a, b) =>
    a.data.title.localeCompare(b.data.title, "zh-CN"),
  );
}

export function articleUrl(id: string) {
  return `/articles/${id}/`;
}
