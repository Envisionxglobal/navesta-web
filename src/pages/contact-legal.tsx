import { SEO } from "@/components/common/SEO";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <section className="text-center flex flex-col items-center pb-[27px]">
      <SEO pageKey="contact-legal" />
      <h1 className="title text-black mt-[40px] md:mt-[60px]">
        Contact <span className="text-red">Navesta</span> legal
      </h1>
      <p className="mt-[12px] md:mt-[32px] max-w-[1000px]">
        For any questions or concerns regarding any of the disclosures, please
        contact our legal team at{" "}
        <a href="mailto:legal@navesta.com" className="link">
          Legal@Navesta.com
        </a>
      </p>
    </section>
  );
};

export default Page;
