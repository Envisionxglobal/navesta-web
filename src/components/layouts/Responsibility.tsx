import Image from "next/image";
import { FC, ReactNode } from "react";
import { P1Layout } from "./P1";

export const ResponsibilityLayout: FC<{
  title: string | ReactNode;
  image?: string;
  description: string;
  children?: ReactNode;
}> = ({ title, description, image, children }) => {
  return (
    <P1Layout title={title} smallTitle="Responsibility">
      <p className="page-padding">{description}</p>
      {image ? (
        <section>
          <div className="w-full h-[202px] md:h-[567px] relative mt-[40px] md:mt-[80px]">
            <Image
              src={image}
              alt=""
              fill
              sizes="100%"
              quality={100}
              priority
              className="object-cover object-center rounded-[24px] hidden-image bg-gray-F0F0F0"
            />
          </div>
        </section>
      ) : (
        ""
      )}
      {children}
    </P1Layout>
  );
};
