import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

export const LinkCTA: FC<{
  title: string;
  icon: string;
  description: string;
  href: string;
}> = ({ description, href, icon, title }) => {
  return (
    <Link
      href={href}
      className="flex flex-col items-center md:items-start group"
    >
      <div className="w-[80px] h-[80px] relative">
        <Image
          src={icon}
          alt={title}
          fill
          sizes="100%"
          quality={100}
          className="object-contain object-center"
        />
      </div>
      <h4 className="mt-[18px] md:mt-[16px]">{title}</h4>
      <p className="alt mt-[10px] md:mt-[16px] max-w-[424.92px]">
        {description}
      </p>
      <span className="leading-[24px] uppercase font-bold text-red mt-[20px] md:mt-[24px] underline decoration-transparent group-hover:decoration-blue transition-colors duration-300">
        learn more
      </span>
    </Link>
  );
};
