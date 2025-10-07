import { ArrowButton } from "@/components/common/ArrowButton";
import { ImageBanner } from "@/components/common/ImageBanner";
import { SEO } from "@/components/common/SEO";
import { PartnershipLayout } from "@/components/layouts/Partnership";
import { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";

const Page: NextPage = () => {
  return (
    <PartnershipLayout
      title={
        <>
          Partnering <span className="text-red">with Navesta</span>
        </>
      }
      description="Navesta Pharmaceuticals values partnerships as a means of improving its product and expanding its reach. By collaborating with other companies and organizations, Navesta can learn, grow and better serve communities in need. Together, we can break down barriers in the healthcare industry and make a positive impact."
      ctas={[
        {
          image: "/partnership/index/cta-1.png",
          content:
            "Navesta believes in partnerships to expand the market for different classes of drugs and improve the health sector locally and internationally. Collaboration allows for utilization of resources and specialties to create better business opportunities.",
          title: (
            <>
              Joint <span className="text-red">ventures</span>
            </>
          ),
        },
        {
          image: "/partnership/index/cta-2.png",
          content:
            "Navesta partners with other companies to bring new products to the market by leveraging their resources and expertise to conduct market research and develop a commercialization plan. This allows for a smoother and more efficient launch of new products and helps Navesta expand its reach to different markets.",
          title: (
            <>
              Marketing <span className="text-red">& distribution</span>
            </>
          ),
        },
      ]}
    >
      <SEO pageKey="partnership" />
      <ImageBanner
        image="/partnership/index/image-banner.png"
        className="mt-[140px] md:mt-[210px]"
      >
        <h5>
          <span className="text-red">Collaborate</span> with us
        </h5>
        <h2 className="mt-[8px] break-words text-black">
          <span className="text-red">Contract manufacturing</span>{" "}
          <span className="relative">
            <span className="relative">organisation</span>
            <svg
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
              viewBox="0 0 317 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 3.18561C8.41681 5.9579 15.6881 5.04363 22.2115 5.29336C59.2546 6.71143 96.362 5.55683 133.41 5.55683C193.961 5.55683 254.462 2 315 2"
                stroke="#4EABEB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
        <ArrowButton
          href={"/partnership/contract-manufacturing"}
          className="mr-auto md:ml-0 ml-auto mt-[41px] md:mt-[60px]"
        >
          learn more
        </ArrowButton>
      </ImageBanner>
    </PartnershipLayout>
  );
};

export default Page;
