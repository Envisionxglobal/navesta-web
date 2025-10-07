import { IMAGE_URL } from "@/cms";
import { SEO } from "@/components/common/SEO";
import { getProduct } from "@/lib/get-product";
import { getProducts } from "@/lib/get-products";
import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Image from "next/image";
import { FC } from "react";
import { ProductProps } from "types";

const Data: FC<{ title: string; value: string; noBorder?: boolean }> = ({
  noBorder,
  title,
  value,
}) => {
  return (
    <div
      className={`grid grid-cols-2 gap-[26px] pb-[16px] text-[14px] leading-[21px] md:text-[18px] md:leading-[27px] ${
        noBorder ? "" : "border-b border-gray-282828 border-opacity-40"
      }`}
    >
      <span className="font-medium">{title}:</span>
      <span className="text-gray-828282 md:text-left text-right">{value}</span>
    </div>
  );
};
const Page: NextPage<{ data: ProductProps }> = ({ data }) => {
  const { brand_name, generic_name, image, specifications, slug } = data;

  return (
    <section className="flex flex-col lg:flex-row items-center">
      <SEO
        pageKey="product"
        props={{
          brand_name,
          generic_name,
          image,
          slug,
        }}
      />
      <div className="w-[55%] hidden lg:flex h-[calc(100vh-240px)] relative">
        <Image
          src={image}
          quality={100}
          priority
          alt={brand_name}
          fill
          sizes="100%"
          className="object-contain object-center hidden-image rounded-[24px] bg-white"
        />
      </div>
      <div className="flex flex-col w-full lg:w-[calc(45%-40px)] lg:ml-[40px]">
        <h1 className="title font-bold">{brand_name}</h1>
        <p className="mt-[6px]">{generic_name}</p>
        <div className="w-full h-[212px] lg:hidden relative mt-[24px]">
          <Image
            src={IMAGE_URL(image)}
            quality={100}
            priority
            alt={brand_name}
            fill
            sizes="100%"
            className="object-contain object-center hidden-image rounded-[24px] bg-white"
          />
        </div>
        <h3 className="mt-[32px] md:mt-[64px] text-[18px] leading-[27px] md:text-[22px] md:leading-[33px] font-bold pb-[2px] border-b-2 border-gray-282828 border-opacity-50">
          Specifications
        </h3>
        <div className="flex flex-col space-y-[18px] mt-[30px]">
          <Data
            title="Active Substance"
            value={specifications.active_substance}
          />
          <Data title="Strength" value={specifications.strength} />
        </div>
      </div>
    </section>
  );
};

export default Page;

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const { products } = await getProducts({});
    return {
      paths: products.map(({ slug }) => ({
        params: { slug },
      })),
      fallback: "blocking",
    };
  } catch (error) {
    return {
      paths: [],
      fallback: "blocking",
    };
  }
};

export const getStaticProps: GetStaticProps = async (ctx) => {
  try {
    const slug = ctx.params?.slug as string;
    const data = await getProduct(slug);
    return {
      props: {
        data,
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      notFound: true,
      revalidate: 60,
    };
  }
};
