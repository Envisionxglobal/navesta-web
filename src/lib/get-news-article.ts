import cms from "@/cms";
import { NewsArticleProps } from "types";

export const getNewsArticle = async (
  slug: string
): Promise<{ article: NewsArticleProps; related: NewsArticleProps[] }> => {
  let groq = `
  *[_type=="newsArticle" && slug.current=="${slug}"][0] {
    "article":{
      title,
        content,
        image,
        "slug":slug.current,
        summary,
        content,
        "date":_updatedAt
    },
  "related":*[_type=="newsArticle" && ^.category->._id==category->._id && _id!=^._id] | order(_updatedAt desc)[0..2]{
    title,
      content,
      image,
      "slug":slug.current,
      summary,
      content,
      "date":_updatedAt
  }
}`;

  const data = await cms.fetch<{
    article: NewsArticleProps;
    related: NewsArticleProps[];
  }>(groq);

  return data;
};
