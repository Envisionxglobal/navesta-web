import { SEO } from "@/components/common/SEO";
import { P1Layout } from "@/components/layouts/P1";
import { NextPage } from "next";
import Image from "next/image";
import { FC } from "react";

const CTA: FC<{
  icon: string;
  title: string;
  description: string;
}> = ({ description, icon, title }) => {
  return (
    <div className="flex flex-col text-center md:text-left items-center md:items-start">
      <div className="relative w-[70px] h-[70px]">
        <Image src={icon} alt={title} fill sizes="100%" quality={100} />
      </div>
      <h4 className="mt-[18px] md:mt-[24px]">{title}</h4>
      <p className="mt-[10px] md:mt-[12px] max-w-[300px]">{description}</p>
    </div>
  );
};

const Page: NextPage = () => {
  return (
    <P1Layout
      smallTitle="Navesta's Operations"
      title={
        <>
          Corporate <span className="text-red">governance</span>
        </>
      }
    >
      <SEO pageKey="about/corporate-governance" />
      <p className="page-padding">
        Navesta Pharmaceuticals firmly believes in the importance of exemplary
        corporate governance. The company continuously prioritizes transparency
        and open communication with all stakeholders through regular
        disclosures, audits, and collaborative discussions. By adhering to the
        highest standards of conduct, Navesta strives to maintain a respected
        reputation as a responsible and ethical corporation.
        <br />
        <br />
        The ultimate goal of Navesta&apos;s commitment to corporate governance is to
        ensure long-term success for the company and its stakeholders. This is
        achieved through vigilant and ethical management strategies that
        prioritize the interests of all stakeholders. Navesta recognizes its
        responsibility to operate as a responsible and respected corporation,
        and is committed to fulfilling that responsibility through its ongoing
        commitment to good governance practices.
      </p>
      <section className="mt-[140px] md:mt-[124px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-[54px] gap-x-[149px]">
        <CTA
          icon={"/about/corporate-governance/icon-1.svg"}
          title="Ethical Conduct"
          description="Navesta Pharmaceuticals' adherence to integrity guides the company's code of ethics and principles in all areas of its business."
        />
        <CTA
          icon={"/about/corporate-governance/icon-2.svg"}
          title="Legal Compliance"
          description="Navesta's employees are obliged to abide by all governing laws and regulations."
        />
        <CTA
          icon={"/about/corporate-governance/icon-3.svg"}
          title="Transparency"
          description="Navesta's employees prioritize transparency, but will keep certain information confidential if it pertains to security or is classified."
        />
      </section>
    </P1Layout>
  );
};

export default Page;
