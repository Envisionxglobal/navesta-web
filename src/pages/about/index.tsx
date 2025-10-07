import { ImageGrid } from "@/components/about/ImageGrid";
import { IntroVideo } from "@/components/common/IntroVideo";
import { LinkCTA } from "@/components/common/LinkCTA";
import { SEO } from "@/components/common/SEO";
import { NextPage } from "next";
import Image from "next/image";
import { FC } from "react";

const CTA: FC<{ title: string; children: string; icon: string }> = ({
  children,
  title,
  icon,
}) => {
  return (
    <div className="flex items-center flex-col md:flex-row">
      <div className="w-[85px] h-[85px] rounded-full bg-red flex items-center justify-center flex-shrink-0">
        <div className="relative w-[52px] h-[52px]">
          <Image
            src={icon}
            alt={title}
            fill
            sizes="100%"
            quality={100}
            className="object-contain object-center"
          />
        </div>
      </div>
      <div className="flex flex-col mt-[27px] md:mt-0 md:ml-[56px] md:w-[calc(100%-85px-56px)]">
        <span className="text-[20px] leading-[30px] font-semibold">
          {title}
        </span>
        <p className="text-white mt-[12px]">{children}</p>
      </div>
    </div>
  );
};

const Page: NextPage = () => {
  return (
    <>
      <SEO pageKey="about" />
      <section className="flex flex-col items-center text-center relative">
        <h5>
          A CULTURE OF INNOVATION <span className="text-red">AND QUALITY</span>
        </h5>
        <h1 className="mt-[20px] md:mt-[12px] title max-w-[842px] text-black">
          We <span className="text-red">firmly believe</span> in delivering the
          highest quality of <span className="text-red">medicine</span>
        </h1>
        <p className="max-w-[727px] mt-[14px] md:mt-[29.5px]">
          We pursue this mission relentlessly, leveraging innovative
          technologies, and constantly striving to improve our product.
        </p>
      </section>
      <ImageGrid
        images={[
          "/about/index/grid-image-1.png",
          "/about/index/grid-image-2.png",
          "/about/index/grid-image-3.png",
          "/about/index/grid-image-4.png",
          "/about/index/grid-image-5.png",
        ]}
      />
      <section className="mt-[100px] md:mt-[206px] flex flex-col items-center md:items-start text-center md:text-left">
        <h5>
          LEADING THE <span className="text-red">INDUSTRY</span>
        </h5>
        <h2 className="max-w-[895px] mt-[8px] md:mt-[12px] text-[26px] md:text-[50px] leading-[33.8px] md:leading-[62.5px]">
          The most <span className="text-red">advanced</span> pharmaceutical{" "}
          <span className="text-blue">manufacturer</span> in{" "}
          <span className="text-blue">Sri Lanka</span>
        </h2>
        <p className="mt-[14px] md:mt-[26px] max-w-[792px]">
          Navesta, having its headquarters in Sri Lanka, is driven by its core
          belief that every human should have access to affordable, quality
          pharmaceuticals. A leading international team of strategists,
          pharmacists, and technical personnel at Navesta works to achieve this
          goal. To date, it has established sustainable solutions that empower
          people of all countries to obtain the medicines they need when they
          need them.
        </p>
      </section>
      <section className="mt-[100px] md:mt-[213px] bg-blue pt-[100px] pb-[89px] md:pt-[85px] md:pb-[117px] text-white">
        <div className="flex flex-col max-w-[787px] items-center md:items-start text-center md:text-left mx-auto">
          <h5>Our values</h5>
          <h1 className="subtitle mt-[8px] md:mt-[12px]">
            <span className="text-white">Things we</span>{" "}
            <span className="text-red">believe</span>{" "}
            <span className="text-white">in</span>
          </h1>
          <p className="mt-[14px] md:mt-[25px] text-white">
            We strive to be an ethical and socially responsible company that
            transforms the way pharmaceuticals are viewed
          </p>
          <div className="flex flex-col space-y-[47px] md:space-y-[93px] mt-[50px] md:mt-[64px]">
            <CTA title="Vision" icon="/about/index/icon-vision.svg">
              Navesta strives to change the world with its commitment to help
              communities develop by eliminating health care barriers through
              being a leading pharmaceutical manufacturer who practices
              sustainability, acts with integrity, and contributes to communities
              across the globe
            </CTA>
            <CTA title="Mission" icon="/about/index/icon-mission.svg">
              Navesta works relentlessly to ensure that its contribution to
              society develops the economy through job creation, empowers its
              employees through self pride and growth, enhances the lives of its customers
              through affordable and high quality products, and continues
              its commitment to the community through environmentally best
              practices of the highest international standards to pave a better
              livelihood for the next generation.
            </CTA>
          </div>
        </div>
      </section>
      <IntroVideo className="mt-[100px] md:mt-[215px]" />
      <section className="flex flex-col mt-[102px] md:mt-[213px] text-center md:text-left">
        <h5>
          OUR <span className="text-red">QUALITY</span> STANDARDS
        </h5>
        <h1 className="subtitle mt-[8px] max-w-[692px]">
          Our products have the capability of positively impacting the lives of
          many{" "}
          <span className="relative text-red">
            <span className="whitespace-nowrap">people and nations</span>
            <svg
              className="absolute w-full left-0 bottom-0"
              viewBox="0 0 530 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 5C141.053 5 280.094 4 419.149 4C455.584 4 491.935 2 528.409 2"
                stroke="#4EABEB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <div className="mt-[25px] md:mt-[57px] grid grid-cols-1 sm:grid-cols-2 gap-[70px]">
          <LinkCTA
            description="We believe in leading by example and adhering to strong corporate governance principles."
            href="/about/corporate-governance"
            icon={"/about/index/icon-co-governance.svg"}
            title="Corporate Governance"
          />
          <LinkCTA
            description="We are committed to meeting local and global regulatory requirements and quality standards."
            href="/about/location-and-facilities"
            icon={"/about/index/icon-location-and-facilities.svg"}
            title="Locations & Facilities"
          />
          <LinkCTA
            description="Our manufacturing facilities and supply chain are managed in accordance with international pharmaceutical regulatory guidelines."
            href="/about/production-capabilities"
            icon={"/about/index/icon-production-capabilities.svg"}
            title="Production Capabilities"
          />
          <LinkCTA
            description="Quality assurance is a core vital point of Navesta, and it is incorporated into all facilities and procedures."
            href="/about/operating-standards"
            icon={"/about/index/icon-operating-standards.svg"}
            title="Operating Standards"
          />
        </div>
      </section>
    </>
  );
};

export default Page;
