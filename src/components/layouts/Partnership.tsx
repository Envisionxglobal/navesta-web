import { FC, ReactNode } from "react";
import { CTA1Props } from "types";
import { CTA1List } from "../common/CTA1List";
import { InquiryForm } from "../common/InquiryForm";
import { P1Layout } from "./P1";

export const PartnershipLayout: FC<{
  title: string | ReactNode;
  description: string;
  ctas: CTA1Props[];
  children?: ReactNode;
}> = ({ description, title, ctas, children }) => {
  return (
    <P1Layout smallTitle="Partnership" title={title}>
      <p className="page-padding">{description}</p>
      <CTA1List items={ctas} className="mt-[80px] md:mt-[120px]" />
      {children}
      <InquiryForm className="mt-[96px] md:mt-[160px]" />
    </P1Layout>
  );
};
