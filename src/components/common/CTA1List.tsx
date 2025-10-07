import Image from "next/image";
import { FC } from "react";
import { CTA1Props } from "types";

export const CTA1: FC<
  CTA1Props & {
    right?: boolean;
    className?: string;
  }
> = ({ content, image, title, link, right, className }) => {
  return (
    <div
      className={`${className || ""} flex flex-col-reverse ${
        right ? "lg:flex-row-reverse" : "lg:flex-row "
      }`}
    >
      <div
        className={`w-full md:w-[411px] h-[230px] md:h-[337px] relative flex-shrink-0 mt-[40px] lg:mt-0 ${
          right ? "lg:ml-[133px]" : "lg:mr-[133px]"
        }`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="100%"
          quality={100}
          className="hidden-image object-cover object-center rounded-[24px] bg-gray-F0F0F0"
        />
      </div>
      <div className="flex flex-col w-full lg:w-[calc(100%-411px-133px)] my-auto">
        <h1 className="subtitle break-words">{title}</h1>
        {typeof content === "string" ? (
          <p className="mt-[11px]">{content}</p>
        ) : (
          <div className="mt-[11px] cta1-content">{content}</div>
        )}
        {link && (
          <a
            className="mt-[20px] text-red underline hover:text-red-500"
            href={link}
            target="_blank"
          >
            {link}
          </a>
        )}
      </div>
    </div>
  );
};

export const CTA1List: FC<{ items: CTA1Props[]; className?: string }> = ({
  items,
  className,
}) => {
  return (
    <section
      className={`${
        className || ""
      } flex flex-col  space-y-[100px] md:space-y-[153px]`}
    >
      {items.map((item, i) => (
        <CTA1 {...item} key={i} right={i % 2 !== 0} />
      ))}
    </section>
  );
};
