import { FacilitiesBanner } from "@/components/common/FacilitiesBanner";
import { SEO } from "@/components/common/SEO";
import { NextPage } from "next";
import { FC } from "react";

const CTA: FC<{ index: number; description: string }> = ({
  index,
  description,
}) => {
  return (
    <div className="flex flex-col items-center relative md:px-[20px]">
      <div className="wired-icon">
        <span className="font-medium text-[16px] text-white md:text-[22px] leading-[28px]">
          {index}
        </span>
      </div>
      <p className="mt-[12px] md:mt-[32px] max-w-[300px] xl:max-w-[342px]">
        {description}
      </p>
    </div>
  );
};

const Page: NextPage = () => {
  return (
    <>
      <SEO pageKey="products/qa" />
      <section className="text-center">
        <h5 className="text-red">products</h5>
        <h1 className="title mt-[20px] md:mt-[12px]">
          Quality <span className="text-red">assurance</span>
        </h1>
        <p className="mt-[32px] md:mt-[36px]">
          Navesta places a strong emphasis on maintaining strict quality control
          to adhere to international Good Manufacturing Practices. This is
          achieved by implementing a comprehensive quality control program that
          spans the entire organization, starting with the foundation of the
          company: its employees, equipment, and facilities. The program begins
          at the procurement of all raw and packaging materials, and continues
          throughout the entire manufacturing process, including sanitation and
          laboratory testing. Stringent records are kept for all daily
          activities to ensure compliance with all rules and regulations and to
          facilitate auditing. This unwavering commitment to quality control is
          a core principle of Navesta and is reflected in all aspects of the
          company&apos;s operations.
        </p>
      </section>
      <section className="mt-[120px] md:mt-[127px] text-center">
        <h1 className="subtitle">
          Quality <span className="text-red">benchmark</span>
        </h1>
        <div className="mt-[64px] md:mt-[58px] flex flex-col lg:flex-row justify-between relative items-center lg:items-start">
          <hr className="w-[calc(100%-300px)] wired-hr" />
          <CTA
            index={1}
            description="Navestas supplier and partner selection process includes a rigorous evaluation that employs the latest quality control and assurance methodologies. This includes on-site audits, third-party references, and surprise inspections to ensure that all suppliers and partners meet Navesta's high standards."
          />
          <div className="wired-vr"></div>
          <CTA
            index={2}
            description="Navestas state-of-the-art manufacturing facility is equipped with the latest, regulatory-approved machinery. The facility's process and testing equipment is subject to regular validation and calibration to ensure accuracy and compliance with industry standards."
          />
          <div className="wired-vr"></div>
          <CTA
            index={3}
            description="Navesta prioritizes quality in warehousing, distribution and supply chain to ensure timely delivery of correct orders to customers. Utilizing advanced software systems Navesta guarantees perfection in meeting customer expectations."
          />
        </div>
      </section>
      <FacilitiesBanner className="mt-[100px] md:mt-[160px]" />
    </>
  );
};

export default Page;
