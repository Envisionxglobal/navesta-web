import { SEO } from "@/components/common/SEO";
import { ResponsibilityLayout } from "@/components/layouts/Responsibility";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <ResponsibilityLayout
      title={<>Sustainability</>}
      description="Navesta is dedicated to protecting the environment and promoting sustainability. Our employees, suppliers, and partners all share this commitment, recognizing the crucial role of the environment in the production of life-saving medicine. We strive to minimize our impact by incorporating eco-friendly practices into all aspects of our business operations and reducing our carbon footprint. By working together, we can preserve the health of the planet and future generations."
      image="/responsibility/sustainability.png"
    >
      <SEO pageKey="responsibility/sustainability" />
    </ResponsibilityLayout>
  );
};

export default Page;
