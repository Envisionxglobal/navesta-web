import { CTA1List } from "@/components/common/CTA1List";
import { ExploreTopics } from "@/components/common/ExploreTopics";
import { SEO } from "@/components/common/SEO";
import { ResponsibilityLayout } from "@/components/layouts/Responsibility";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <ResponsibilityLayout
      title={
        <>
          Corporate <span className="text-red">Social responsibility</span>
        </>
      }
      description="Navesta is dedicated to conducting business with a sense of social responsibility, balancing our commercial goals with the well-being of our employees, the environment, our supply chain, and the communities we serve. We are committed to upholding the highest standards of ethics and operating practices that contribute to a sustainable future for all stakeholders."
    >
      <SEO pageKey="responsibility" />
      <CTA1List
        className="mt-[80px] md:mt-[120px]"
        items={[
          {
            title: "Employees",
            image: "/responsibility/index/cta-1.png",
            content:
              "Navesta is committed to fostering a positive and inclusive work environment for all employees. We believe that a diverse workforce and a culture of respect and inclusion are key to our success. We provide equal opportunities and fair treatment to all employees, and we are committed to providing training, development and career advancement opportunities to support our employees' growth and success. In addition, we provide competitive compensation and benefits, and promote work-life balance to support the well-being of our employees. We are dedicated to being a responsible and ethical employer, and we strive to create a positive and fulfilling work experience for all employees.",
          },
          {
            title: "Community",
            image: "/responsibility/index/cta-2.png",
            content:
              "Navesta is committed to being a socially responsible company, not just in terms of our impact on the environment and our supply chain, but also in terms of our impact on the communities in which we operate. We believe in giving back to the communities that support us and strive to make a positive impact through community involvement, charitable donations, and volunteerism. Whether it's supporting local schools and non-profits, or participating in community development projects, Navesta is dedicated to making a difference in the lives of those in the communities where we do business.",
          },
          {
            title: "Environment",
            image: "/responsibility/index/cta-3.png",
            content:
              "Navesta is committed to ensuring that our operations have a minimal impact on the environment. We strive to reduce our carbon footprint and implement sustainable practices in all aspects of our business, from sourcing materials to manufacturing processes. We also make sure that our products and packaging are environmentally-friendly and biodegradable. Additionally, we partner with organizations that share our values and work towards protecting and preserving the natural environment. We believe that our responsibility to the environment is not only an ethical obligation, but also a crucial step towards a sustainable future for all.",
          },
        ]}
      />
      <ExploreTopics
        title={
          <>
            Explore{" "}
            <span className="relative whitespace-nowrap">
              related <span className="text-red">topics</span>
              <svg
                className="w-full h-auto absolute bottom-0 md:bottom-[10%] left-1/2 -translate-x-1/2"
                viewBox="0 0 546 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 2.88921C13.1115 4.96843 25.7026 4.28272 36.9989 4.47002C101.144 5.53357 165.4 4.66762 229.553 4.66762C334.405 4.66762 439.171 2 544 2"
                  stroke="#4EABEB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        }
        topics={[
          { href: "/responsibility/programs", name: "programs" },
          {
            href: "/responsibility/health-and-safety",
            name: "health & safety",
          },
          { href: "/responsibility/sustainability", name: "sustainability" },
        ]}
        className="mt-[120px] md:mt-[220px]"
      />
    </ResponsibilityLayout>
  );
};

export default Page;
