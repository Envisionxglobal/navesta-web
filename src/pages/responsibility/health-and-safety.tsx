import { SEO } from "@/components/common/SEO";
import { ResponsibilityLayout } from "@/components/layouts/Responsibility";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <ResponsibilityLayout
      title={
        <>
          Health <span className="text-red">& safety</span>
        </>
      }
      description="Navesta prioritizes the health and safety of its employees, community, environment, and stakeholders. We aim to have a workplace free from injuries and illnesses, providing a safe and healthy environment for all. Navesta implements comprehensive health and safety measures throughout the workplace and educates employees on their role in maintaining a safe environment. Our management regularly audits and holds everyone accountable for their health and safety performance, ensuring compliance with all legal requirements, Good Manufacturing Practices, and industry-leading health and safety standards."
      image="/responsibility/health-and-safety.png"
    >
      <SEO pageKey="responsibility/health-and-safety" />
    </ResponsibilityLayout>
  );
};

export default Page;
