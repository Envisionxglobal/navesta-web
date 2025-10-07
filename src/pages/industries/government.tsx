import { SEO } from "@/components/common/SEO";
import { IndustriesLayout } from "@/components/layouts/Industries";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <IndustriesLayout
      title="Government"
      description="Navesta recognizes the important role of the government in the pharmaceutical industry, particularly as a regulator and partner in ensuring access to necessary prescriptions for citizens. To achieve this goal, Navesta engages with governments through a variety of means, including Public-Private Partnerships (PPP) and participating in tender bids. Through these partnerships, Navesta aims to work closely with government agencies to help ensure the availability of essential medications for the communities they serve."
      ctas={[
        {
          image: "/industries/government/cta-1.png",
          content:
            "Navesta partners with governments through joint ventures to solve healthcare needs, utilizing Public-Private Partnerships to improve health outcomes and increase access to high-quality pharmaceuticals.",
          title: (
            <>
              Public <span className="text-red">private partnership</span>
            </>
          ),
        },
        {
          image: "/industries/government/cta-2.png",
          content:
            "Navesta actively seeks out opportunities to contribute to the development of the healthcare sector by participating in government tenders within its areas of expertise. By bidding on these projects, the company aims to play a role in improving healthcare outcomes and advancing the industry.",
          title: (
            <>
              Government <span className="text-red">tenders</span>
            </>
          ),
        },
      ]}
    >
      <SEO pageKey="industries/government" />
    </IndustriesLayout>
  );
};

export default Page;
