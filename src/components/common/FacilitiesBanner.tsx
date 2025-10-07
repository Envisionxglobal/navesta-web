import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { ArrowButton } from "./ArrowButton";

export const FacilitiesBanner: FC<{ className?: string }> = ({ className }) => {
  return (
    <section className={`${className || ""} flex lg:flex-row flex-col`}>
      <div className="md:w-[411px] h-[337px] relative">
        <Image
          src={"/about/location-and-facilities/horana-factory.png"}
          alt="Collaborate with Navesta"
          fill
          sizes="100%"
          className="object-cover object-center rounded-[24px]"
        />
      </div>
      <div className="flex flex-col mb-auto w-full ml-auto mt-[24px] lg:mt-auto lg:w-[calc(100%-133px-411px)]">
        <h1 className="subtitle">
          <span className="text-red">Navesta&apos;s</span> facilities
        </h1>
        <p className="mt-[24px] md:mt-[11px]">
          Navesta&apos;s commitment to producing high-quality products is reflected
          in its ongoing investments in facilities and equipment.
        </p>
        <ArrowButton
          href="/about/location-and-facilities"
          className="mt-[24px] md:mt-[32px] w-max max-w-full"
        >
          learn more
        </ArrowButton>
      </div>
    </section>
  );
};
