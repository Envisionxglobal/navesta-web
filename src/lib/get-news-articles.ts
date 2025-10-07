import { NEWS_ARTICLES_PER_PAGE } from "../../config";
import cms from "@/cms";
import { NewsArticleProps } from "types";

export const getNewsArticles = async ({
  p,
  query,
}: {
  p?: number;
  query?: string;
}): Promise<{ count: number; articles: NewsArticleProps[] }> => {
  let pagination = "";
  if (p) {
    const ps = (p - 1) * NEWS_ARTICLES_PER_PAGE;
    const pe = ps + NEWS_ARTICLES_PER_PAGE - 1;
    pagination = `[${ps}..${pe}]`;
  }
  let searchQuery = query
    ? `&& ([lower(title),lower(slug),lower(summary),lower(pt::text(content))] match "${query.toLowerCase()}" || [lower(title),lower(slug),lower(summary),lower(pt::text(content))] match "${query.toLowerCase()}*")`
    : ``;
  let groq = `{
    "count":count(*[_type=="newsArticle" ${searchQuery}]),
    "articles":*[_type=="newsArticle" ${searchQuery}] | order(_updatedAt desc)${pagination}{
        title,
        content,
        image,
        "slug":slug.current,
        summary,
        content,
        "date":_updatedAt
    }
}`;

  const articles = await cms.fetch<{
    count: number;
    articles: NewsArticleProps[];
  }>(groq);
  return articles;
};
