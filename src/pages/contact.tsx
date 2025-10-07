import { InquiryForm } from "@/components/common/InquiryForm";
import { LocationMap } from "@/components/common/LocationMap";
import { SEO } from "@/components/common/SEO";
import { NextPage } from "next";
import { FC, ReactNode } from "react";

const CTA: FC<{ title: string; children: ReactNode }> = ({
  children,
  title,
}) => {
  return (
    <div className="flex flex-col text-center md:text-left md:pb-[40px] md:border-b border-black">
      <h3 className="mb-[15.4px] md:mb-[36px]">{title}</h3>
      <p>{children}</p>
    </div>
  );
};

const Page: NextPage = () => {
  return (
    <>
      <SEO pageKey="contact" />
      <section className="flex flex-col text-center md:text-left">
        <h5>
          <span className="text-red">get in</span> touch
        </h5>
        <h1 className="title mt-[20px] md:mt-[12px]">
          Contract manufacturing <span className="text-red">collaboration</span>
        </h1>
      </section>
      <section className="mt-[82px] md:mt-[66px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[21px] gap-y-[28px] pb-[50px] border-b border-black md:border-b-0 md:pb-0">
        <CTA title="Head Office">
          <span>
            No. 29/3, Kirimandala Mawatha, Nawala, Rajagiriya, Sri Lanka.
          </span>
          <br />
          <br />
          <span className="leading-[28px] md:leading-[36px]">
            T:{" "}
            <a href="tel:+94 (11) 286-1800" className="ct-link">
              +94 (11) 286-1800
            </a>
            <br />
            F:{" "}
            <a href="fax:+94 (11) 286-5847" className="ct-link">
              +94 (11) 286-5847
            </a>
            <br />
            <a
              title="Send an Email"
              href="mailto:info@navesta.com"
              className="ct-link"
            >
              info@navesta.com
            </a>
            <br />
            <a className="ct-link" href="https://maps.app.goo.gl/MuvbLpYw4mfy1X267" target="_blank">Map location</a>
          </span>
        </CTA>
        <CTA title="Manufacturing">
          <span>
            107 A, Nakandala Road, Kindelpitiya, Millewa, Horana, Sri Lanka.
          </span>
          <br />
          <br />
          <span className="leading-[28px] md:leading-[36px]">
            T:{" "}
            <a
              title="Make a call"
              href="tel:+94 (34) 225-4200"
              className="ct-link"
            >
              +94 (34) 225-4200
            </a>
            <br />
            F:{" "}
            <a
              title="Send a Fax"
              href="fax:+94 (34) 225-3777"
              className="ct-link"
            >
              +94 (34) 225-3777
            </a>
            <br />
            <a className="ct-link" href="https://maps.app.goo.gl/VrVa7XputmCHUjTNA" target="_blank">Map location</a>
          </span>
        </CTA>
        <CTA title="Socials">
          <span className="leading-[28px] md:leading-[36px]">
            <a
              target={"_blank"}
              href="https://www.linkedin.com/company/navesta-pharmaceuticals-pvt-ltd/"
              className="ct-link"
            >
              LinkedIn
            </a>
            <br />
            <a
              target={"_blank"}
              href="https://www.facebook.com/NavestaPharma"
              className="ct-link"
            >
              Facebook
            </a>
          </span>
        </CTA>
      </section>
      <LocationMap className="mt-[50px]" />
      <InquiryForm className="mt-[112px] md:mt-[213px]" />
    </>
  );
};

export default Page;
