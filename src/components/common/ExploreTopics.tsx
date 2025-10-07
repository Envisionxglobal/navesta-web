import Link from "next/link";
import { FC, ReactNode } from "react";
import { ArrowButton } from "./ArrowButton";

export const ExploreTopics: FC<{
  title: ReactNode;
  topics: { name: string; href: string }[];
  className?: string;
}> = ({ title, topics, className }) => {
  return (
    <section className={`${className}`}>
      <div className="rounded-[40px] border-[2px] border-red px-[37px] md:px-[72px] lg:px-[126px] pt-[24px] md:pt-[40px] pb-[38px] md:pb-[90px] flex flex-col items-center">
        <h1 className="text-center subtitle relative">{title}</h1>
        <div className="w-full grid grid-cols-1 gap-y-[32px] gap-x-[30px] lg:grid-cols-2 xl:grid-cols-3 items-center mt-[40px] md:mt-[69px]">
          {topics.map(({ href, name }, i) => (
            <ArrowButton
              key={i}
              href={href}
              className="w-full max-w-[320px] mx-auto"
            >
              {name}
            </ArrowButton>
          ))}
        </div>
      </div>
    </section>
  );
};
