import Image from "next/image";
import { FC } from "react";
import circular from "@/assets/global-circular.svg";
export const CircularText: FC<{ className: string }> = ({ className }) => {
  return (
    <Image
      src={circular}
      alt="What Others Says About Us"
      className={`${className} absolute w-[187px] md:w-[244px] h-[187px] md:h-[244px] animate-spin-slow pointer-events-none select-none`}
      width={244}
      height={244}
      quality={100}
    />
  );
};

export const Pointer: FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      className={className}
      width="56"
      height="81"
      viewBox="0 0 56 81"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28.0002 38.6073C25.348 38.6073 22.8044 37.554 20.9291 35.6792C19.0537 33.8043 18.0001 31.2615 18.0001 28.61C18.0001 25.9586 19.0537 23.4157 20.9291 21.5408C22.8044 19.666 25.348 18.6127 28.0002 18.6127C30.6523 18.6127 33.1959 19.666 35.0713 21.5408C36.9466 23.4157 38.0002 25.9586 38.0002 28.61C38.0002 29.9229 37.7416 31.2229 37.239 32.4358C36.7365 33.6487 35.9999 34.7508 35.0713 35.6792C34.1427 36.6075 33.0403 37.3439 31.827 37.8463C30.6138 38.3487 29.3134 38.6073 28.0002 38.6073ZM28.0002 0.617554C20.5741 0.617554 13.4521 3.56675 8.20106 8.81635C2.95001 14.066 0 21.1859 0 28.61C0 49.6043 28.0002 80.596 28.0002 80.596C28.0002 80.596 56.0003 49.6043 56.0003 28.61C56.0003 21.1859 53.0503 14.066 47.7993 8.81635C42.5482 3.56675 35.4263 0.617554 28.0002 0.617554Z"
        fill="#DC0222"
      />
    </svg>
  );
};

export const LocationMap: FC<{ className?: string }> = ({ className }) => {
  return (
    <section className={`${className || ""} relative`}>
      <CircularText className="bottom-[-90px] md:bottom-[-100px] right-[-60px] md:right-[-80px]" />
      <a className="block relative w-full h-[532px] md:h-[594px]" href="https://www.google.com/maps/place/Navesta+Pharmaceuticals/@6.8938261,79.8773113,16.02z/data=!4m10!1m2!2m1!1snavesta+pharmaceuticals!3m6!1s0x3ae25a260d9681b1:0xab38ee2e8f404071!8m2!3d6.894328!4d79.886842!15sChduYXZlc3RhIHBoYXJtYWNldXRpY2Fsc5IBFnBoYXJtYWNldXRpY2FsX2NvbXBhbnngAQA!16s%2Fg%2F11c1_vtmwd" target="_blank">
        <Image
          src={"/about/location-and-facilities/map.png"}
          fill
          alt="A Map"
          sizes="100%"
          quality={100}
          className="object-contain bg-gray-F0F0F0 object-center rounded-[40px]"
        />
      </a>
    </section>
  );
};
