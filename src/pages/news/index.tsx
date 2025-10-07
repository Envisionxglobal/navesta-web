import { IMAGE_URL } from "@/cms";
import { ArrowButton } from "@/components/common/ArrowButton";
import { SEO } from "@/components/common/SEO";
import { getNewsArticles } from "@/lib/get-news-articles";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { FC, useDeferredValue, useEffect, useState } from "react";
import { NewsArticleProps } from "types";
import { FROM_TIME } from "utils";

const NewsArticle: FC<NewsArticleProps & { nb?: boolean }> = ({
  date,
  image,
  slug,
  summary,
  title,
  nb,
}) => {
  return (
    <Link
      href={`/news/${slug}`}
      title={`View this news article`}
      className={`flex flex-col-reverse lg:flex-row pb-[24px] md:pb-[44px] group ${
        !nb ? "border-gray-282828 border-opacity-20 border-b" : ""
      }`}
    >
      <div className="flex flex-col w-full mr-auto lg:w-[calc(100%-404px)]">
        <span className="text-gray-828282">{FROM_TIME(date)}</span>
        <h4 className="mt-[8px] md:mt-[16px]">{title}</h4>
        <p className="md:mt-[22px] mt-[12px] line-clamp-3">{summary}</p>
        <span className="mt-[24px] uppercase font-semibold text-red group-hover:underline">
          Read more
        </span>
      </div>
      <div className="w-full md:w-[284px] h-[202px] md:h-[231px] relative mb-[32px] lg:mb-0 overflow-hidden rounded-[24px]">
        <Image
          src={IMAGE_URL(image)}
          alt={title}
          fill
          sizes="100%"
          quality={100}
          className="object-cover object-center rounded-[24px] group-hover:scale-110 transition-transform duration-500 bg-gray-F0F0F0"
        />
      </div>
    </Link>
  );
};

const Page: NextPage = () => {
  const [pagination, setPagination] = useState(0);
  const [showingArticles, setShowingArticles] = useState<NewsArticleProps[]>(
    []
  );
  const [loadingMore, setLoadingMore] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showingCount, setShowingCount] = useState(0);

  const dQuery = useDeferredValue(searchQuery);

  useEffect(() => {
    if (dQuery) {
      search();
    } else {
      setShowingArticles([]);
      loadMore(1);
    }
  }, [dQuery]);

  const search = async () => {
    setShowingArticles([]);
    setPagination(1);
    setSearching(true);
    try {
      const { articles, count } = await getNewsArticles({
        p: 1,
        query: dQuery,
      });
      setShowingCount(count);
      setShowingArticles(articles);
      setSearching(false);
    } catch (error) {
      setSearching(false);
      alert("Unable to search news articles due to an error!");
    }
  };

  const loadMore = async (newPagination: number) => {
    setLoadingMore(true);
    try {
      const { articles, count } = await getNewsArticles({
        p: newPagination,
        query: dQuery.length > 0 ? dQuery : undefined,
      });
      setShowingCount(count);

      setShowingArticles((op) =>
        pagination ? [...op, ...articles] : articles
      );
      setLoadingMore(false);
      setPagination(newPagination);
    } catch (error) {
      setLoadingMore(false);
      alert("Unable to load more news articles due to an error!");
    }
  };
  return (
    <>
      <SEO pageKey="news" />
      <section className="flex flex-col items-center text-center">
        <h1 className="title">
          Latest <span className="text-red">news</span>
        </h1>
        <label className="flex mt-[31px] md:mt-[40px] border border-red rounded-full md:rounded-[20px] bg-white px-[13px] md:px-[18px] py-[12px] md:py-[19px] items-center w-full max-w-[591px]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.7656 14.6895L10.6934 9.61719C11.4805 8.59961 11.9062 7.35547 11.9062 6.04688C11.9062 4.48047 11.2949 3.01172 10.1895 1.9043C9.08398 0.796875 7.61133 0.1875 6.04688 0.1875C4.48242 0.1875 3.00977 0.798828 1.9043 1.9043C0.796875 3.00977 0.1875 4.48047 0.1875 6.04688C0.1875 7.61133 0.798828 9.08398 1.9043 10.1895C3.00977 11.2969 4.48047 11.9062 6.04688 11.9062C7.35547 11.9062 8.59766 11.4805 9.61523 10.6953L14.6875 15.7656C14.7024 15.7805 14.72 15.7923 14.7395 15.8004C14.7589 15.8084 14.7797 15.8126 14.8008 15.8126C14.8218 15.8126 14.8427 15.8084 14.8621 15.8004C14.8815 15.7923 14.8992 15.7805 14.9141 15.7656L15.7656 14.916C15.7805 14.9011 15.7923 14.8835 15.8004 14.864C15.8084 14.8446 15.8126 14.8238 15.8126 14.8027C15.8126 14.7817 15.8084 14.7609 15.8004 14.7414C15.7923 14.722 15.7805 14.7043 15.7656 14.6895ZM9.14062 9.14062C8.3125 9.9668 7.21484 10.4219 6.04688 10.4219C4.87891 10.4219 3.78125 9.9668 2.95312 9.14062C2.12695 8.3125 1.67188 7.21484 1.67188 6.04688C1.67188 4.87891 2.12695 3.7793 2.95312 2.95312C3.78125 2.12695 4.87891 1.67188 6.04688 1.67188C7.21484 1.67188 8.31445 2.125 9.14062 2.95312C9.9668 3.78125 10.4219 4.87891 10.4219 6.04688C10.4219 7.21484 9.9668 8.31445 9.14062 9.14062Z"
              fill="#828282"
            />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(
                e.target.value.replaceAll("/", "").replaceAll("\\", "")
              )
            }
            placeholder="Search"
            className="w-[calc(100%-22px)] outline-none ml-auto text-black placeholder-gray-828282 font-medium"
          />
        </label>
        {dQuery ? (
          <span className="text-center text-gray-828282 mt-[40px]">
            {searching
              ? "Searching..."
              : `${showingCount || "No"} article${
                  showingCount === 1 ? "" : "s"
                } found`}
          </span>
        ) : (
          ""
        )}
      </section>
      <section className="flex flex-col space-y-[24px] md:space-y-[44px] mt-[40px] md:mt-[124px]">
        {showingArticles.map((article, i) => (
          <NewsArticle
            {...article}
            key={i}
            nb={i === showingArticles.length - 1}
          />
        ))}
        <div className="flex items-center justify-center py-[20px]">
          {!searching && showingArticles.length < showingCount ? (
            <ArrowButton
              down
              onClick={() => loadMore(pagination + 1)}
              disabled={loadingMore}
            >
              {loadingMore ? "Loading..." : "Load More"}
            </ArrowButton>
          ) : (
            ""
          )}
        </div>
      </section>
    </>
  );
};

export default Page;
