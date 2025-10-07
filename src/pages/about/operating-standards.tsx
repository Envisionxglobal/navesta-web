import { ImageBanner } from "@/components/common/ImageBanner";
import { SEO } from "@/components/common/SEO";
import { P1Layout } from "@/components/layouts/P1";
import { NextPage } from "next";
import { FC } from "react";

const CTA: FC<{ title: string; description: string }> = ({
  description,
  title,
}) => {
  return (
    <div className="flex text-left">
      <svg
        className="w-[24px] md:w-[36px] h-[24px] md:h-[36px] flex-shrink-0 relative top-[4px]"
        viewBox="0 0 36 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3.841 10.284C2.96231 9.40533 1.5377 9.40533 0.659003 10.284C-0.219668 11.1627 -0.219668 12.5874 0.659003 13.466L11.909 24.716C12.7877 25.5946 14.2124 25.5946 15.091 24.716L35.341 4.466C36.2196 3.58731 36.2196 2.1627 35.341 1.284C34.4624 0.405332 33.0377 0.405332 32.159 1.284L13.5 19.9431L3.841 10.284Z"
          fill="#33B5F1"
        />
      </svg>

      <div className="flex flex-col w-[calc(100%-36px)] md:w-[calc(100%-56px)] ml-auto max-w-[523px]">
        <h4>{title}</h4>
        <p className="max-w-[300px] mt-[12px]">{description}</p>
      </div>
    </div>
  );
};

const Page: NextPage = () => {
  return (
    <P1Layout
      smallTitle="Navesta's Operations"
      title={
        <>
          Operating <span className="text-red">Standards</span>
        </>
      }
    >
      <SEO pageKey="about/operating-standards" />
      <p className="page-padding">
        Navesta is fully committed to adhering to local and international
        pharmaceutical regulations and ensuring the safety of both its employees
        and consumers. These are critical aspects that form the foundation of
        the company&apos;s operations and values. Additionally, Navesta places a
        strong emphasis on quality assurance, ensuring that all facilities and
        procedures are held to the highest standards. This unwavering devotion
        to compliance, safety, and quality assurance is a core principle of
        Navesta, and is reflected in all aspects of the company&apos;s operations.
      </p>
      <ImageBanner
        className="mt-[67px] md:mt-[120px]"
        image="/about/operating-standards/image-banner.jpg"
      >
        <h2 className="relative w-max max-w-full">
          <span>Standards</span>
          <svg
            className="w-full left-0 absolute bottom-[6%]"
            viewBox="0 0 259 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 3.22949C7.22151 5.56778 13.1383 4.79664 18.4466 5.00727C48.5894 6.20334 78.7845 5.22949 108.931 5.22949C158.203 5.22949 207.434 2.22949 256.695 2.22949"
              stroke="#4EABEB"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </h2>
        <div className="flex flex-col mt-[40px] md:mt-[51px] space-y-[40px]">
          <CTA
            title="Local manufacturing standards"
            description="Navesta adheres to Sri Lankas Ministry of Health regulations and holds the necessary certifications and documentation for its operations."
          />
          <CTA
            title="European Union Good Manufacturing Practises (EU-GMP)"
            description="Maintaing its drive to be the leading manufacturer, Navesta is in the process of obtaining its European Union Good Manufacturing Prqctises Certification."
          />
          <CTA
            title="Good manufacturing practices"
            description="Navesta has implemented a system for ensuring that each and every product is consistent and controlled according to international quality standards."
          />
        </div>
      </ImageBanner>
    </P1Layout>
  );
};

export default Page;
