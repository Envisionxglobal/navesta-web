import { SEO } from "@/components/common/SEO";
import { IndustriesLayout } from "@/components/layouts/Industries";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <IndustriesLayout
      title={
        <>
          Non-governmental <span className="text-red">organisations</span>
        </>
      }
      description="Navesta acknowledges the vital role that Non-Governmental Organizations (NGOs) play in providing healthcare to remote and underserved communities, particularly during emergencies. These organizations are often the first and only providers of assistance in many developing economies. By partnering with NGOs, Navesta seeks to combine its resources and expertise with those of the NGOs to swiftly address pressing health needs and challenges, regardless of the economic situation or emergency context."
      ctas={[
        {
          image: "/industries/ngo/cta-1.png",
          content:
            "Navesta believes that health education and the proper use of pharmaceuticals is important for individuals, families and communities. Health education can lead to a better understanding of how to live a healthy life and promote the well-being of communities and societies. Navesta sees this as a fundamental aspect in empowering individuals to improve their own lives and the lives of those around them.",
          title: (
            <>
              Education <span className="text-red">& academia</span>
            </>
          ),
        },
        {
          image: "/industries/ngo/cta-2.png",
          content:
            "To effectively carry out their programs, NGOs require access to necessary resources. Navesta partners with NGOs to help them acquire the products they need to serve the communities they work with.",
          title: "Procurement",
        },
        {
          image: "/industries/ngo/cta-3.png",
          content:
            "In emergency situations, quick response and efficient mobilization are essential. Navesta is dedicated to helping communities improve their healthcare and is committed to providing assistance during disasters in any way it can.",
          title: (
            <>
              Emergency <span className="text-red">relief</span>
            </>
          ),
        },
      ]}
    >
      <SEO pageKey="industries/ngo" />
    </IndustriesLayout>
  );
};

export default Page;
