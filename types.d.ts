import { ReactNode } from "react";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";
export type ImageProps = SanityImageSource;

export interface CTA1Props {
  title: ReactNode;
  content: ReactNode | string;
  image: string;
  link?: string;
}

export interface ProductProps {
  slug: string;
  brand_name: string;
  generic_name: string;
  image: string;
  specifications: {
    active_substance: string;
    strength: string;
  };
}

export interface NewsArticleProps {
  date: string;
  title: string;
  image: ImageProps;
  summary: string;
  content: any;
  slug: string;
}

export interface CareerProps {
  title: string;
  description: any;
  qualifications: string[];
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  ogType?: string;
  ogPathname: string;
}
