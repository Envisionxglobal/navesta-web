import { IMAGE_URL } from "@/cms";
import { SEO } from "@/components/common/SEO";
import { getNewsArticle } from "@/lib/get-news-article";
import { getNewsArticles } from "@/lib/get-news-articles";
import { PortableText } from "@portabletext/react";
import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { NewsArticleProps } from "types";
import { FROM_TIME } from "utils";

const RichContent: FC<{ content: any }> = ({ content }) => {
  return (
    <PortableText
      value={content}
      components={{
        types: {
          image: ({ value }: any) => {
            if (!value || !value.asset) return <></>;
            const src = IMAGE_URL(value);

            return <ArticleImage src={src} alt={value.alt} />;
          },
        },
        marks: {
          link: ({ value, text }: any) => {
            return (
              <a
                href={value.href}
                target={value.blank ? "_blank" : "_self"}
                className="underline hover:text-primary transition-colors duration-200"
                rel="noreferrer"
                title={value.title}
              >
                {text}
              </a>
            );
          },
        },
      }}
    />
  );
};
const ArticleImage: FC<{ src: string; alt: string }> = ({ src, alt }) => {
  return (
    <div className="w-full h-[220px] md:h-[490px] relative mt-[40px] rounded-[24px] pointer-events-none select-none">
      <Image
        src={src}
        alt={alt}
        fill
        quality={100}
        sizes="100%"
        className="object-cover object-center md:rounded-[10px]"
      />
    </div>
  );
};

const RelatedArticle: FC<NewsArticleProps & { nb?: boolean }> = ({
  date,
  image,
  slug,
  summary,
  title,
  nb,
}) => {
  return (
    <Link
      title="View this news article"
      href={`/news/${slug}`}
      className={`flex flex-col group pb-[24px] ${
        nb ? "" : "border-b md:border-b-0 border-gray-828282 border-opacity-20"
      }`}
    >
      <div className="w-full h-[202px] md:h-[231px] relative overflow-hidden rounded-[24px]">
        <Image
          src={IMAGE_URL(image)}
          alt={title}
          fill
          sizes="100%"
          quality={100}
          className="object-cover object-center rounded-[24px] transition-transform duration-500 group-hover:scale-110 bg-gray-F0F0F0"
        />
      </div>
      <span className="mt-[32px] md:mt-[17px] text-gray-828282 text-opacity-80">
        {FROM_TIME(date)}
      </span>
      <h4 className="mt-[8px] md:mt-[16px]">{title}</h4>
      <p className="mt-[12px] md:mt-[22px] line-clamp-4">{summary}</p>
      <span className="font-semibold uppercase text-red mt-[24px] group-hover:underline">
        read more
      </span>
    </Link>
  );
};

const Page: NextPage<{
  article: NewsArticleProps;
  related: NewsArticleProps[];
}> = ({ article, related }) => {
  const { content, date, image, title, summary, slug } = article;

  return (
    <section>
      <SEO
        pageKey="news-article"
        props={{
          title,
          description: summary,
          slug,
          image,
        }}
      />
      <section className="flex without-space flex-col text-center max-w-[1000px] mx-auto">
        <span className="text-gray-828282 text-opacity-80">
          {FROM_TIME(date)}
        </span>
        <h1 className="title font-bold mt-[8px] md:mt-[16px]">{title}</h1>
        <div className="w-full h-[202px] md:h-[458px] relative mt-[32px] md:mt-[47px]">
          <Image
            src={IMAGE_URL(image)}
            alt={title}
            fill
            sizes="100%"
            quality={100}
            className="object-cover object-center rounded-[24px]"
          />
        </div>
      </section>
      <section className="rich-content max-w-[1000px] without-space mx-auto mt-[32px] md:mt-[40px] flex flex-col pb-[64px] md:pb-[100px] border-b border-gray-282828 border-opacity-20">
        <RichContent content={content} />
        <Link
          title="View all articles"
          href={"/news"}
          className="flex items-center space-x-[13px] font-semibold uppercase text-red group mt-[40px] md:mt-[82px]"
        >
          <svg
            className="transition-transform duration-500 group-hover:translate-x-[-10px]"
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 17L1 9L9 1"
              stroke="#ED1C24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Go back</span>
        </Link>
      </section>
      {related.length > 0 ? (
        <section className="mt-[64px] md:mt-[107px] flex flex-col max-w-[1000px] mx-auto w-full without-space">
          <h1 className="subtitle">
            You <span className="text-red">might also</span> like...
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] md:gap-[72px] mt-[40px] md:mt-[27px]">
            {related.map((article, i) => (
              <RelatedArticle
                key={i}
                {...article}
                nb={i === related.length - 1}
              />
            ))}
          </div>
        </section>
      ) : (
        ""
      )}
    </section>
  );
};

export default Page;

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const { articles } = await getNewsArticles({});
    return {
      paths: articles.map(({ slug }) => ({
        params: { slug },
      })),
      fallback: "blocking",
    };
  } catch (error) {
    return {
      paths: [],
      fallback: "blocking",
    };
  }
};

export const getStaticProps: GetStaticProps = async (ctx) => {
  try {
    const slug = ctx.params?.slug as string;
    const data = await getNewsArticle(slug);
    return {
      props: {
        ...data,
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      notFound: true,
      revalidate: 60,
    };
  }
};
