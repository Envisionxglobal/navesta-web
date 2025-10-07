import Image from "next/image";
import { FC } from "react";
import logo from "@/assets/logo.gif";
export const PageLoader: FC = () => {
  return (
    <div className="fixed w-full h-full left-0 top-0 bg-white flex items-center justify-center flex-col">
      <Image
        quality={100}
        priority
        src={logo}
        alt="Navesta Logo"
        className="w-[124px] h-[68px] md:w-[166px] md:h-[91px] object-contain object-center hidden-image"
      />
      <span className="text-red mt-[10px] uppercase text-[14px] font-semibold">
        Loading...
      </span>
    </div>
  );
};
