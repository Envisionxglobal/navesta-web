import { ArrowButton } from "@/components/common/ArrowButton";
import { FacilitiesBanner } from "@/components/common/FacilitiesBanner";
import { LinkCTA } from "@/components/common/LinkCTA";
import { SEO } from "@/components/common/SEO";

import { NextPage } from "next";
import Image from "next/image";
import { FC } from "react";

const StatisticCTA: FC<{
  title: string;
  description: string;
  icon: string;
}> = ({ description, icon, title }) => {
  return (
    <article className="flex flex-col text-center items-center lg:mb-0 relative">
      <div className="wired-icon">
        <Image
          alt={description}
          src={icon}
          width={32}
          height={32}
          className="object-contain object-center"
        />
      </div>
      <h2 className="text-red mt-[25px] md:mt-[30px]">{title}</h2>
      <p className="alt mt-[4px] max-w-[183px]">{description}</p>
    </article>
  );
};

const Page: NextPage = () => {
  return (
    <>
      <SEO pageKey="industries" />
      <section className="">
        <div className="text-center flex flex-col items-center border-b pb-[60px] md:pb-[120px]">
          <h5 className="text-black">
            <span className="text-red">Navesta</span> Industries
          </h5>
          <h1 className="title mt-[20px] md:mt-[11px] text-black">
            Access <span className="text-red">for all</span>
          </h1>
          <p className="mt-[19px] md:mt-[36px] max-w-[571px]">
            Navesta&apos;s mission is to provide access to high-quality, affordable
            pharmaceuticals for all.
          </p>
          {/* <ArrowButton className="mt-[29px] md:mt-[40px]" href={"/about"}>
            Learn more
          </ArrowButton> */}
        </div>
      </section>
      <section className="flex flex-col mt-[80px] md:mt-[120px] text-center md:text-left">
        <h5>
          OUR <span className="text-red">QUALITY</span> STANDARDS
        </h5>
        <h1 className="subtitle mt-[8px] max-w-[592px]">
          Learn more about{" "}
          <span className="relative text-red">
            <span className="whitespace-nowrap">Navesta’s Industries</span>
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
            description="Navesta partners with governments to improve healthcare."
            href="/industries/government"
            icon={"/industries/index/icon-government.svg"}
            title="Government"
          />
          <LinkCTA
            description="Strategic corporate alliances to enhance product quality and capture market-share."
            href="/industries/private-sector"
            icon={"/industries/index/icon-private-sector.svg"}
            title="Private Sector"
          />
          <LinkCTA
            description="Navesta partners with NGOs to address critical health needs in remote communities."
            href="/industries/non-governmental-organizations"
            icon={"/industries/index/icon-ngo.svg"}
            title="NGO"
          />
          <LinkCTA
            description="Partnerships bring new ideas and strengths to enhance both parties' growth."
            href="/partnership"
            icon={"/industries/index/icon-colloborative.svg"}
            title="Collaborative opportunities"
          />
        </div>
      </section>
      <section className="mt-[120px] md:mt-[186px]">
        <h1 className="subtitle text-center">
          Our <span className="text-red">statistics</span>
        </h1>
        <div className="mt-[64px] relative md:mt-[75px] flex flex-col lg:flex-row items-center lg:items-start justify-between lg:space-y-0">
          <hr className="w-[calc(100%-128px)] wired-hr" />
          <StatisticCTA
            description="Production capability of vials per annum (Penicillin injectables)"
            icon={"/industries/index/icon-test-tube.svg"}
            title="50M"
          />
          <hr className="wired-vr" />
          <StatisticCTA
            description="Manufacturing capabilities of tablets"
            icon={"/industries/index/icon-tablet.svg"}
            title="700M"
          />
          <hr className="wired-vr" />
          <StatisticCTA
            description="Manufacturing capabilities of capsules"
            icon={"/industries/index/icon-pill.svg"}
            title="350M"
          />
          <hr className="wired-vr" />
          <StatisticCTA
            description="Manufacturing Dry powder suspensions per annum"
            icon={"/industries/index/icon-pulse.svg"}
            title="10M"
          />
        </div>
      </section>
      <FacilitiesBanner className="mt-[100px] md:mt-[208px]" />
    </>
  );
};

export default Page;
