import { ArrowButton } from "@/components/common/ArrowButton";
import { ImageBanner } from "@/components/common/ImageBanner";
import { IntroVideo } from "@/components/common/IntroVideo";
import { LinkCTA } from "@/components/common/LinkCTA";
import { useScreenWidth } from "@/useScreenWidth";
import { GetStaticProps, NextPage } from "next";
import Image from "next/image";
import { FC, useRef, useState } from "react";
import { NewsArticleProps } from "types";
import circular from "@/assets/news-circular.svg";
import Link from "next/link";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";
import { FROM_TIME } from "utils";
import { SEO } from "@/components/common/SEO";
import { IMAGE_URL } from "@/cms";
import { getNewsArticles } from "@/lib/get-news-articles";

const RotatingIcon: FC = () => {
  return (
    <div className="w-[340px] h-[340px] items-center justify-center xl:flex hidden absolute right-[-90px] top-[200px]">
      <svg
        className="absolute"
        width="219"
        height="219"
        viewBox="0 0 219 219"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="109.5" cy="109.5" r="109.35" fill="#ED1C24" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M67.2625 65.6218C74.3474 111.858 82.6112 141.908 91.2423 152.824C96.4204 159.374 102.424 159.22 111.454 152.308C119.512 146.142 130.39 134.708 142.179 120.014C152.336 107.355 173.39 78.3031 172.927 77.5858C172.809 77.4048 167.17 83.1388 160.394 90.3288C139.818 112.165 125.78 123.148 114.762 126.031C108.809 127.588 101.322 125.959 96.7121 122.104C87.3011 114.233 77.633 93.368 68.7657 61.7941C67.0081 55.5332 65.4203 50.3771 65.239 50.3372C65.0577 50.2973 65.9678 57.1748 67.2625 65.6218ZM107.869 93.3113C103.196 94.5288 99.8519 98.2277 98.8561 103.281C98.0808 107.218 98.3646 108.449 100.866 111.977C103.168 115.225 104.633 116.275 107.85 116.983C113.396 118.202 117.704 116.858 120.748 112.958C124.383 108.3 124.439 103.262 120.91 98.246C117.824 93.8581 112.909 91.9984 107.869 93.3113Z"
          fill="#F0F0F0"
        />
      </svg>
      <Image
        src={circular}
        alt="What Others Says About Us"
        className="absolute animate-spin-slow pointer-events-none select-none"
        width={280}
        height={280}
        quality={100}
      />
    </div>
  );
};

const NewsArticle: FC<NewsArticleProps> = ({ date, slug, title, image }) => {
  return (
    <Link
      title={`View this news article`}
      href={`/news/${slug}`}
      className="rounded-l-full w-full flex text-white relative border-r-[4px] border-red group text-left max-w-[899px]"
    >
      <Image
        src={IMAGE_URL(image)}
        alt={title}
        className="rounded-l-full object-cover object-center bg-gray-F0F0F0"
        fill
        quality={100}
        sizes="100%"
      />
      <div className="flex md:flex-row w-full flex-col bg-black bg-opacity-10 transition-all group-hover:backdrop-blur-none duration-300 backdrop-blur-[10px] rounded-l-full items-center px-[82px] pr-[30px] pb-[18px] md:pb-[46px] pt-[48px] md:pt-[31px]">
        <div className="flex flex-col w-full md:w-[calc(100%-70px)]">
          <h6>{FROM_TIME(date)}</h6>
          <h3 className="mt-[6px] md:mt-[13px]">{title}</h3>
        </div>
        <div className="w-[37px] flex-shrink-0 rounded-full mt-[27px] md:mt-0 ml-auto md:ml-[20px] group-hover:translate-x-[10px] transition-transform duration-300 md:w-[49px] h-[37px] md:h-[49px] bg-white flex items-center justify-center">
          <svg
            width="10"
            height="18"
            viewBox="0 0 10 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1L9 9L0.999999 17"
              stroke="#ED1C24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
};

const Page: NextPage<{ articles: NewsArticleProps[] }> = ({ articles }) => {
  const sw = useScreenWidth();
  const { scrollY } = useScroll();
  const [videoScale, setVideoScale] = useState(1);
  const hideVideoEl = useRef<HTMLElement>(null);
  useMotionValueEvent(scrollY, "change", (sy) => {
    if (!hideVideoEl.current) return;

    const { top } = hideVideoEl.current.getBoundingClientRect();

    if (sy < top) {
      const scale = 1 - sy / top;
      setVideoScale(scale > 0 ? scale : 0);
    } else {
      setVideoScale(0);
    }
  });

  return (
    <>
      <SEO pageKey="home" />
      <motion.div
        className="fixed top-0 right-0 w-full sm:w-[52%] h-full z-0"
      >
        <video
          autoPlay
          muted
          preload="auto"
          playsInline
          loop
          className="object-contain object-right-bottom bg-white w-full h-full"
        >
          <source src={"/home/bg-video.mp4"} type="video/mp4" />
        </video>
        <div className="absolute w-[100px] bg-gradient-to-l from-[#ffffffaa] to-transparent h-full right-0 top-0"></div>
      </motion.div>
      <section className="pt-[clamp(32px,6vh,100px)] relative">
        <div className="flex flex-col my-auto items-start">
          <h1 className="title text-black">
            Eliminating
            <br />
            <span className="relative">
              <span className="font-fasthand font-normal text-[55px] leading-[55px] text-red md:text-[105px] md:leading-[105px]">
                healthcare
              </span>
              <svg
                className="w-full absolute left-1/2 -translate-x-1/2 bottom-0"
                width="424"
                height="14"
                viewBox="0 0 424 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 11.9572C55.3119 11.9572 108.632 12.1525 161.941 11.7094C228.379 11.1571 294.869 10.026 361.066 6.07298C381.285 4.86561 401.426 3.13103 421.633 1.9231"
                  stroke="#4EABEB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            barriers
          </h1>
          <ArrowButton href="/about" className="mt-[42px] md:mt-[64px]">
            Learn More
          </ArrowButton>
        </div>
      </section>
      <IntroVideo className="mt-[394px] md:mt-[446px]  relative" />
      <section className="mt-[100px] md:mt-[213px] flex flex-col items-start  relative">
        <h1 className="subtitle lg:max-w-[50%]">
          We strive to <span className="text-red">change the world</span> with
          our <span className="text-blue">commitment</span> to help communities
          develop, by{" "}
          <span className="text-red">eliminating health care barriers</span> by
          being a{" "}
          <span className="text-blue">leading pharmaceutical manufacturer</span>
          .
        </h1>
        <ArrowButton
          href="/industries"
          down
          className="mt-[40px] md:mt-[60px]"
          alt
        >
          learn more
        </ArrowButton>
      </section>
      <ImageBanner
        image="/home/image-banner.png"
        className="mt-[100px] md:mt-[213px]  relative"
        imgClassName="object-right"
      >
        <h5>
          OUR <span className="text-red">QUALITY</span> STANDARDS
        </h5>
        <h1 className="subtitle mt-[8px]">
          Committed to <span className="text-red">Quality</span>, Value &{" "}
          <span className="text-red relative whitespace-nowrap">
            Innovation
            <svg
              className="w-full absolute left-1/2 -translate-x-1/2 bottom-0"
              viewBox="0 0 503 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 3C12.23 5.33829 23.8222 4.56714 34.2222 4.77778C93.2781 5.97385 152.437 5 211.5 5C308.033 5 404.487 2 501 2"
                stroke="#4EABEB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <ArrowButton href="/products" className="mt-[40px] md:mt-[77px]">
          Explore our Products
        </ArrowButton>
      </ImageBanner>
      <section className="mt-[100px] md:mt-[213px] grid grid-cols-1 lg:grid-cols-2 gap-[56px] lg:gap-[135px]  relative">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="subtitle text-black">
            Collaborative <span className="text-red">relationships</span> with
            local and{" "}
            <span className="relative whitespace-nowrap">
              global entities
              <svg
                className="w-full absolute left-0 bottom-0"
                viewBox="0 0 398 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 5C106.076 5 210.144 4 314.222 4C341.493 4 368.701 2 396 2"
                  stroke="#4EABEB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            who share our vision and goals.
          </h1>
        </div>
        <div className="flex flex-col items-center md:items-start space-y-[52px] md:space-y-[47px] text-center md:text-left">
          <LinkCTA
            description="Committed to building strong partnerships with governments on their role as regulators and the protector of their citizens."
            href="/industries/government"
            icon={"/home/icon-government.svg"}
            title="Government"
          />
          <LinkCTA
            description="Committed to providing businesses of all sizes with access to the quality health care they need."
            href="/industries/private-sector"
            icon={"/home/icon-private-sector.svg"}
            title="Private Sector"
          />
          <LinkCTA
            description="We believe that collaborative work has the ability to quickly tackle some of the world's most dire healthcare needs."
            href="/industries/non-governmental-organizations"
            icon={"/home/icon-ngo.svg"}
            title="Non-Governmental Organizations"
          />
        </div>
      </section>
      <section
        ref={hideVideoEl}
        className="mt-[100px] relative md:mt-[198px] flex flex-col items-center md:items-start text-center md:text-left"
      >
        <RotatingIcon />
        <h1 className="subtitle">
          From the <span className="text-red">press</span>
        </h1>
        <p className="mt-[14px] md:mt-[26px] alt max-w-[494px]">
          Read about our recent activities.
        </p>
        {sw >= 768 ? (
          <ArrowButton href="/news" className="mt-[60px]">
            View all stories
          </ArrowButton>
        ) : (
          ""
        )}
        <div className="flex flex-col mt-[80px] md:mt-[134px] space-y-[20px] md:space-y-[30px] w-full">
          {articles.map((a, i) => (
            <NewsArticle {...a} key={i} />
          ))}
        </div>
        {sw < 768 ? (
          <ArrowButton href="/news" className="mt-[80px]">
            View all stories
          </ArrowButton>
        ) : (
          ""
        )}
      </section>
    </>
  );
};

export default Page;

export const getStaticProps: GetStaticProps = async () => {
  try {
    const { articles } = await getNewsArticles({ p: 1 });
    return {
      props: {
        articles: articles.slice(0, 3),
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      redirect: {
        destination: "/500",
        permanent: false,
      },
      revalidate: 60,
    };
  }
};
