import Image from "next/image";
import { FC, ReactNode } from "react";

export const ImageBanner: FC<{
  children: ReactNode;
  image: string;
  className?: string;
  imgClassName?: string;
}> = ({ children, image, className, imgClassName }) => {
  return (
    <section className={`${className || ""} w-full  flex flex-col lg:flex-row`}>
      <div className="flex bg-white flex-col items-center w-full  lg:w-[60%] md:items-start py-[50px] md:py-[89px] px-[20px] md:px-[40px] md:text-left text-center border-[2px] border-red rounded-tl-[40px] rounded-tr-[40px] lg:rounded-tr-none lg:rounded-bl-[40px]">
        {children}
      </div>
      <div className="h-[221px] md:h-[322px] lg:h-auto relative w-full lg:w-[40%]">
        <div className="w-full lg:w-[12px] grid grid-rows-2 lg:grid-rows-1 lg:grid-cols-2 h-[12px] lg:h-full absolute left-0 top-0 z-10">
          <div className="bg-red"></div>
          <div className="bg-blue"></div>
        </div>
        <Image
          src={image}
          fill
          sizes="100%"
          alt="Banner Image"
          quality={100}
          className={`${imgClassName} object-cover rounded-bl-[40px] lg:rounded-bl-none lg:rounded-tr-[40px] rounded-br-[40px] bg-gray-F0F0F0`}
        />
      </div>
    </section>
  );
};
