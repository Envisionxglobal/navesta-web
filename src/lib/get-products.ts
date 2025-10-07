import { PRODUCTS_PER_PAGE } from "./../../config";
import cms from "@/cms";
import { ProductProps } from "types";

export const getProducts = async ({
  p,
  category,
}: {
  p?: number;
  category?: string;
}): Promise<{ count: number; products: ProductProps[] }> => {
  let pagination = "";
  if (p) {
    const ps = (p - 1) * PRODUCTS_PER_PAGE;
    const pe = ps + PRODUCTS_PER_PAGE - 1;
    pagination = `[${ps}..${pe}]`;
  }

  let groq = `{
    "count":count(*[_type=="product"${
      category ? ` && category=="${category}"` : ""
    }]),
    "products":*[_type=="product"${
      category ? ` && category=="${category}"` : ""
    }] | order(order)${pagination}{
      brand_name,
      generic_name,
      "image":image.asset->url,
      "slug":slug.current,
      specifications
  }
  }`;

  const data = await cms.fetch<{ count: number; products: ProductProps[] }>(
    groq
  );
  return data;
};
