import { ArrowButton } from "@/components/common/ArrowButton";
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
          Contract <span className="text-red">manufacturing</span>
        </>
      }
      description="Navesta offers contract manufacturing services to optimize and streamline drug production. Our EU-GMP and PIC/S compliant facility specializes in sterile Beta Lactam dry powder injectable products. Our team focuses on providing a high-quality service to partners and clients, from inquiry to delivery."
      ctas={[
        {
          image: "/partnership/contract-manufacturing/cta-1.png",
          content:
            "Navesta offers comprehensive contract manufacturing services for penicillin dry powder injectable products in glass vials from 5ml to 30ml. Our facility includes filling, testing, and private labeling for both domestic and international markets.",
          title: (
            <>
              Commercial <span className="text-red">manufacturing</span>
            </>
          ),
        },
        {
          image: "/partnership/contract-manufacturing/cta-2.png",
          content: (
            <>
              <p>
                Navesta offers comprehensive in-house testing services through
                our quality assurance laboratory.
              </p>
              <ul className="mt-[12px]">
                <li>
                  Chemical & Microbiological testing of water, as per
                  pharmacopeia
                </li>
                <li>Sterility Testing</li>
                <li>Bacterial Endotoxins Test (BET)</li>
                <li>Microbial Limit Test (MLT)</li>
              </ul>
            </>
          ),
          title: (
            <>
              Product & <span className="text-red">stability testing</span>
            </>
          ),
        },
        {
          image: "/partnership/contract-manufacturing/cta-3.png",
          content: (
            <>
              <p>
                Our team of experts assist with the development and execution of
                labels, printing, and packaging.
              </p>
              <ul className="mt-[12px]">
                <li>Label Design</li>
                <li>Printing Services</li>
                <li>Packing Material Sourcing</li>
                <li>Secondary and Tertiary Packaging</li>
              </ul>
            </>
          ),

          title: <>Packaging</>,
        },
      ]}
    >
      <SEO pageKey="partnership/contract-manufacturing" />
      <section>
        <div className="w-full rounded-[40px] bg-white border-[2px] border-red mt-[100px] md:mt-[180px] grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col pt-[24px] pb-[32px] md:pb-[99px] md:pt-[40px] pl-[37px] pr-[37px] lg:pr-0 lg:pl-[102px] md:text-left text-center">
            <h2 className="text-black">
              Explore other{" "}
              <span className="text-red relative">
                <span>partnerships</span>
                <svg
                  className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[110%] md:w-full"
                  viewBox="0 0 330 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 2.5928C8.68333 3.97895 16.2566 3.52181 23.051 3.64668C61.6326 4.35571 100.281 3.77841 138.868 3.77841C201.934 3.77841 264.948 2 328 2"
                    stroke="#4EABEB"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-[30px] md:mt-[32px]">
              If interested in partnership with Navesta to pursue contract
              manufacturing, locally or internationally, please fill out the
              form below.
            </p>
          </div>
          <div className="flex flex-col my-auto space-y-[32px] md:space-y-[24px] px-[37px] lg:px-[100px] pb-[65px] md:pt-[65px]">
            <ArrowButton
              href={"/partnership"}
              className="w-full md:w-max max-w-[300px] md:max-w-full mx-auto md:mx-0"
            >
              joint ventures
            </ArrowButton>

            <ArrowButton
              href={"/partnership"}
              className="w-full md:w-max max-w-[300px] md:max-w-full mx-auto md:mx-0"
            >
              Marketing & distribution
            </ArrowButton>
            <ArrowButton
              href={"/industries/non-governmental-organizations"}
              className="w-full md:w-max max-w-[300px] md:max-w-full mx-auto md:mx-0"
            >
              NGO
            </ArrowButton>
            <ArrowButton
              href={"/partnership"}
              className="w-full md:w-max max-w-[300px] md:max-w-full mx-auto md:mx-0"
            >
              partnerships
            </ArrowButton>
          </div>
        </div>
      </section>
    </PartnershipLayout>
  );
};

export default Page;
