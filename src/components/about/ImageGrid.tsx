import { useScreenWidth } from "@/useScreenWidth";
import Image from "next/image";
import { FC } from "react";
import Marquee from "react-fast-marquee";
const MarqueeSlide: FC<{ src: string }> = ({ src }) => {
  return (
    <div className="relative w-[279.53px] h-[207.46px] md:w-[383px] md:h-[305px] mx-[10px]">
      <Image
        src={src}
        fill
        sizes="100%"
        quality={100}
        alt="Slide"
        className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
      />
    </div>
  );
};

export const ImageGrid: FC<{
  images: [string, string, string, string, string];
}> = ({ images }) => {
  const sw = useScreenWidth();
  if (sw > 1024)
    return (
      <section className="mt-[45px] grid grid-cols-3 grid-rows-2 gap-x-[22px] gap-y-[40px]">
        <div className="relative h-[200px] xl:h-[285px]">
          <Image
            src={images[0]}
            fill
            sizes="100%"
            quality={100}
            alt="Slide"
            className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
          />
        </div>
        <div className="relative row-span-2">
          <Image
            src={images[1]}
            fill
            sizes="100%"
            quality={100}
            alt="Slide"
            className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
          />
        </div>
        <div className="relative h-[200px] xl:h-[285px]">
          <Image
            src={images[2]}
            fill
            sizes="100%"
            quality={100}
            alt="Slide"
            className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
          />
        </div>
        <div className="relative h-[200px] xl:h-[285px]">
          <Image
            src={images[3]}
            fill
            sizes="100%"
            quality={100}
            alt="Slide"
            className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
          />
        </div>
        <div className="relative h-[200px] xl:h-[285px]">
          <Image
            src={images[4]}
            fill
            sizes="100%"
            quality={100}
            alt="Slide"
            className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
          />
        </div>
      </section>
    );

  return (
    <section className="without-space mt-[50px]">
      <Marquee gradient={false}>
        {[...images, ...images, ...images, ...images, ...images].map(
          (image, i) => (
            <MarqueeSlide src={image} key={i} />
          )
        )}
      </Marquee>
    </section>
  );
};
