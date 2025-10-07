import { FC, ReactNode } from "react";

export const DocumentLayout: FC<{ children?: ReactNode; title: string }> = ({
  children,
  title,
}) => {
  return (
    <section>
      <section className="flex flex-col max-w-[1000px] mx-auto without-space document">
        <h1 className="title text-black">{title}</h1>
        <br />
        <br />
        {children}
      </section>
    </section>
  );
};
