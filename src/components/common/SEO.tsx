import Head from "next/head";
import { FC } from "react";
import { DEFAULT_SEO_DATA, seo } from "seo-data";

export const SEO: FC<{ pageKey: keyof typeof seo; props?: any }> = ({
  pageKey,
  props,
}) => {
  const data = seo[pageKey] ? seo[pageKey](props) : DEFAULT_SEO_DATA;
  const { description, keywords, title, ogImage, ogType, ogPathname } = data;
  const DESCRIPTION = description.replaceAll("<br/>", "");
  const WEB_URL = `https://navesta.com/` + ogPathname;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta name="keywords" content={keywords} />
      {/* og */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={WEB_URL} />
      <meta property="og:type" content={ogType || "website"} />
      <meta property="og:image" content={ogImage || "/intro-poster.png"} />
      {/* twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="twitter:domain" content="mvseweddings.com" />
      <meta property="twitter:url" content={WEB_URL} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={DESCRIPTION} />
      <meta name="twitter:image" content={ogImage || "/intro-poster.png"} />
    </Head>
  );
};
