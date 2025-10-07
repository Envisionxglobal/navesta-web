import { SEO } from "@/components/common/SEO";
import { IndustriesLayout } from "@/components/layouts/Industries";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <IndustriesLayout
      title={
        <>
          Private <span className="text-red">sector</span>
        </>
      }
      description="Navesta believes that strategic partnerships are vital to driving economic growth, by fostering new connections and promoting innovative ideas. In the healthcare industry, these partnerships can take many forms, from working closely with suppliers to identifying opportunities for cost savings, to exploring new ventures that can bring new products or services to market. Navesta is dedicated to forming these partnerships with businesses that share our goal of improving healthcare in communities around the world. By uniting with other businesses in the industry, we believe that we can create meaningful change and make a lasting impact on healthcare outcomes globally."
      ctas={[
        {
          image: "/industries/private-sector/cta-1.png",
          content:
            "Navesta is dedicated to working with credible suppliers to ensure the quality of materials used in our products, in order to enhance the overall quality of our offerings.",
          title: "Suppliers",
        },
        {
          image: "/industries/private-sector/cta-2.png",
          content:
            "Navesta is committed to partnering with other pharmaceutical manufacturers and corporations to develop high-quality products through collaborations.",
          title: "Manufacturing",
        },
        {
          image: "/industries/private-sector/cta-3.png",
          content:
            "Navesta believes that having a strong global distribution system is essential for ensuring that people around the world have access to high-quality, affordable pharmaceuticals. The company is dedicated to continually improving its distribution system to make it as accessible as possible for all individuals.",
          title: "Distribution",
        },
      ]}
    >
      <SEO pageKey="industries/private-sector" />
    </IndustriesLayout>
  );
};

export default Page;
