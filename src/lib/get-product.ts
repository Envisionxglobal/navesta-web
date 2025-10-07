import cms from "@/cms";
import { ProductProps } from "types";

export const getProduct = async (slug: string): Promise<ProductProps> => {
  let groq = `*[_type=="product" && slug.current=="${slug}"][0] {
    brand_name,
    generic_name,
    "image":image.asset->url,
    "slug":slug.current,
    specifications
}`;

  const product = await cms.fetch<ProductProps>(groq);
  return product;
};
