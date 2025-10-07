import { ArrowButton } from "@/components/common/ArrowButton";
import { ImageBanner } from "@/components/common/ImageBanner";
import { SEO } from "@/components/common/SEO";
import { getProducts } from "@/lib/get-products";
import { GetStaticProps, NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { FC, useEffect, useState } from "react";
import { ProductProps } from "types";

const ProductCard: FC<ProductProps> = ({
  brand_name,
  generic_name,
  image,
  specifications,
  slug,
}) => {
  return (
    <Link
      href={`/products/view/${slug}`}
      title={"View this product"}
      className="px-[15px] py-[28px] rounded-[24px] border border-black flex flex-col bg-white bg-opacity-20 backdrop-blur-[5px] group hover:scale-95 transition-all active:border-blue duration-300"
    >
      <div className="flex flex-col">
        <div className="flex flex-col xl:flex-row xl:justify-between items-start xl:space-x-4 mb-3 xl:mb-0">
          <h3 className="xl:max-w-[calc(100%-140px)]">{brand_name}</h3>
          <span className="product-label xl:justify-self-end">
            {specifications.strength.split("/").length == 2 ? (
              <>
                <span className="whitespace-nowrap">{specifications.strength.split("/")[0]}</span>
                <span> / </span>
                <span className="whitespace-nowrap">{specifications.strength.split("/")[1]}</span>
              </>
            ): (
              <span>{specifications.strength}</span>
            )}
          </span>
        </div>
        <p className="alt xl:max-w-[calc(100%-140px)]">{generic_name}</p>
      </div>
      <div className="w-full h-[214px] md:h-[268px] mt-[20px] relative group-hover:scale-110 transition-transform duration-300">
        <Image
          src={image}
          alt={brand_name}
          fill
          sizes="100%"
          quality={100}
          className="object-contain object-center rounded-[24px]"
        />
      </div>
    </Link>
  );
};

const Page: NextPage<{
  osd: { products: ProductProps[]; count: number };
  dry_powder: { products: ProductProps[]; count: number };
}> = ({ osd, dry_powder }) => {
  const [pagination, setPagination] = useState({ dry_powder: 1, osd: 1 });
  const [showingProducts, setShowingProducts] = useState({
    dry_powder: dry_powder.products,
    osd: osd.products,
  });
  const [loading, setLoading] = useState(false);
  const [showingSection, setShowingSection] = useState(0);

  const loadOsdMore = async () => {
    setLoading(true);
    try {
      const newPagination = pagination.osd + 1;
      const { products } = await getProducts({
        p: newPagination,
        category: "osd",
      });
      setShowingProducts((op) => ({ ...op, osd: [...op.osd, ...products] }));
      setLoading(false);
      setPagination((op) => ({ ...op, osd: newPagination }));
    } catch (error) {
      setLoading(false);
      alert("Unable to load more products due to an error!");
    }
  };

  const loadDryPowderMore = async () => {
    setLoading(true);
    try {
      const newPagination = pagination.dry_powder + 1;
      const { products } = await getProducts({
        p: newPagination,
        category: "dry-powder",
      });
      setShowingProducts((op) => ({
        ...op,
        dry_powder: [...op.dry_powder, ...products],
      }));
      setLoading(false);
      setPagination((op) => ({ ...op, dry_powder: newPagination }));
    } catch (error) {
      setLoading(false);
      alert("Unable to load more products due to an error!");
    }
  };

  useEffect(() => {
    const category = localStorage.getItem("products_category");
    setShowingSection(category === "osd" ? 1 : 0);
  }, []);

  const changeSection = (v: number) => {
    setShowingSection(v);
    const category = ["dry-powder", "osd"][v];
    localStorage.setItem("products_category", category);
  };
  return (
    <>
      <SEO pageKey="products" />

      <section className="flex flex-col text-center md:text-left">
        <h5>
          Innovation that <span className="text-red">saves lives</span>
        </h5>
        <h1 className="title mt-[20px] md:mt-[12px]">
          Product <span className="text-red">portfolio</span>
        </h1>
        <p className="mt-[14px] md:mt-[36px] max-w-[590px]">
          Navesta Pharmaceuticals specializes in the production of all forms of
          penicillin/ Beta Lactam antibiotic. Each and every product goes
          through a rigorous quality control process to ensure its safety and
          efficacy.
        </p>
      </section>
      <section className="mt-[102px] md:mt-[203px] flex flex-col">
        <div className="flex flex-col py-[50px] border-y border-black">
          <div className="flex mb-[100px] border-b border-[#e0e0e0] overflow-auto space-x-[60px] w-max max-w-full">
            <button
              disabled={showingSection === 0}
              onClick={() => changeSection(0)}
              className="text-left transition-colors duration-300 border-b border-b-transparent disabled:border-b-blue text-[#bdbdbd] disabled:text-red text-[20px] leading-[30px] md:text-[32px] md:leading-[48px] font-semibold"
            >
              Dry Powder Injections
            </button>
            <button
              disabled={showingSection === 1}
              onClick={() => changeSection(1)}
              className="text-left transition-colors duration-300 text-[20px] border-b border-b-transparent disabled:border-b-blue text-[#bdbdbd] disabled:text-red leading-[30px] md:text-[32px] md:leading-[48px] font-semibold"
            >
              OSD Products
            </button>
          </div>
          <div className="flex overflow-hidden">
            <div
              className="flex items-start w-max transition-transform duration-300"
              style={{
                transform: showingSection
                  ? "translateX(-100%)"
                  : "translateX(0)",
              }}
            >
              <div className={[
                "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[35px] gap-y-[20px] md:gap-y-[35px] lg:gap-y-[100px] w-full flex-shrink-0",
                showingSection ? "h-0": "h-auto",
              ].join(" ")}>
                {showingProducts.dry_powder.map((p, i) => (
                  <ProductCard {...p} key={i} />
                ))}

                <div className="sm:col-span-2 md:col-span-3 flex items-center justify-center">
                  {showingProducts.dry_powder.length < dry_powder.count ? (
                    <ArrowButton
                      down
                      onClick={loadDryPowderMore}
                      disabled={loading}
                    >
                      {loading ? "Loading..." : "Load More"}
                    </ArrowButton>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[35px] gap-y-[20px] md:gap-y-[35px] lg:gap-y-[100px] w-full flex-shrink-0">
                {showingProducts.osd.map((p, i) => (
                  <ProductCard {...p} key={i} />
                ))}

                <div className="sm:col-span-2 md:col-span-3 flex items-center justify-center">
                  {showingProducts.osd.length < osd.count ? (
                    <ArrowButton down onClick={loadOsdMore} disabled={loading}>
                      {loading ? "Loading..." : "Load More"}
                    </ArrowButton>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ImageBanner
        className="mt-[100px] md:mt-[214px]"
        image="/products/image-banner.png"
      >
        <h5>
          <span className="text-red">Contact</span> us
        </h5>
        <h1 className="subtitle mt-[8px]">
          <span className="text-red">Contract manufacturing</span>{" "}
          <span className="relative">
            collaborations
            <svg
              className="absolute left-0 bottom-0 w-full"
              viewBox="0 0 360 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 2.72943C9.29463 5.06772 17.5606 4.29657 24.9765 4.50721C67.087 5.70328 109.271 4.72943 151.387 4.72943C220.221 4.72943 288.999 1.72943 357.818 1.72943"
                stroke="#4EABEB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <ArrowButton
          className="mt-[41px] md:mt-[60px] w-max max-w-full md:mx-0 mx-auto"
          href="/contact"
        >
          Learn more
        </ArrowButton>
      </ImageBanner>
    </>
  );
};

export default Page;

export const getStaticProps: GetStaticProps = async () => {
  try {
    const osdProducts = await getProducts({ p: 1, category: "osd" });
    const dryPowderProducts = await getProducts({
      p: 1,
      category: "dry-powder",
    });

    return {
      props: {
        osd: osdProducts,
        dry_powder: dryPowderProducts,
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      redirect: {
        destination: "/500",
        permanent: false,
      },
      revalidate: 60,
    };
  }
};
