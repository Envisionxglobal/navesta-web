import { FC, ReactNode } from "react";
import { CTA1Props } from "types";
import { CTA1List } from "../common/CTA1List";
import { InquiryForm } from "../common/InquiryForm";
import { P1Layout } from "./P1";

export const IndustriesLayout: FC<{
  title: string | ReactNode;
  description: string;
  ctas: CTA1Props[];
  children?: ReactNode;
}> = ({ description, title, ctas, children }) => {
  return (
    <P1Layout
      smallTitle={
        <>
          Navesta <span className="text-black">industires</span>
        </>
      }
      title={title}
    >
      <p className="page-padding">{description}</p>
      <CTA1List items={ctas} className="mt-[80px] md:mt-[120px]" />
      <InquiryForm className="mt-[100px] md:mt-[200px]" />
      {children}
    </P1Layout>
  );
};
