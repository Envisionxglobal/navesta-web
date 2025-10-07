import { FC, ReactNode } from "react";

export const P1Layout: FC<{
  smallTitle: string | ReactNode;
  title: string | ReactNode;
  children?: ReactNode;
}> = ({ smallTitle, title, children }) => {
  return (
    <>
      <section className="flex flex-col">
        <h5 className="text-red">{smallTitle}</h5>
        <h1 className="title mb-[20px] md:mb-[26px] mt-[12px] text-black">
          {title}
        </h1>
      </section>
      {children}
    </>
  );
};
