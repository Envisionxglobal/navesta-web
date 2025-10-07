import { SEO } from "@/components/common/SEO";
import { DocumentLayout } from "@/components/layouts/Document";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <DocumentLayout title="Transparency">
      <SEO pageKey="transparency" />
      <p>
        Navesta&apos;s employees will maintain transparency unless security or
        confidential information is involved.
      </p>
    </DocumentLayout>
  );
};
export default Page;
