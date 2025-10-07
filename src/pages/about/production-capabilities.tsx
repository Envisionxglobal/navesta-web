import { CTA1List } from "@/components/common/CTA1List";
import { ExploreTopics } from "@/components/common/ExploreTopics";
import { SEO } from "@/components/common/SEO";
import { P1Layout } from "@/components/layouts/P1";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <P1Layout
      smallTitle="Navesta's Operations"
      title={
        <>
          Production <span className="text-red">capabilities</span>
        </>
      }
    >
      <SEO pageKey="about/productions-capabilities" />
      <p className="page-padding">
        Navesta&apos;s manufacturing and supply chain operations are aligned with
        international pharmaceutical regulatory standards. The company currently
        operates one facility, with plans to construct two additional factories
        within the next five years. Navesta&apos;s approach of aggressive strategic
        planning and adaptability to industry and global health changes, enables
        us to increase capacity, expand product lines and develop accordingly.
        This approach serves as the basis for Navesta&apos;s overall manufacturing
        strategy.
      </p>
      <CTA1List
        className="mt-[69px] md:mt-[120px]"
        items={[
          {
            content:
              "Navesta's manufacturing and supply teams are dedicated to producing top-quality drugs and ensuring timely delivery. The company closely manages the supply chain to make sure that patients have access to the pharmaceuticals they need.",
            image: "/about/production-capabilities/cta-1.png",
            title: (
              <>
                Manufacturing <span className="text-red">& supply</span>
              </>
            ),
          },
          {
            content:
              "Navesta's Horana facility, spanning 40,000 sq. ft., is a pioneering sterile dry powder injectable plant in Sri Lanka. The facility is equipped with cutting-edge technology and designed to comply with guidance and regulations from NMRA, cGMP, EU-GMP, and PIC/S.",
            image: "/about/location-and-facilities/horana-factory.png",
            title: (
              <>
                Horana facility <span className="text-red">capability</span>
              </>
            ),
          },
        ]}
      />
      <ExploreTopics
        className="mt-[120px] md:mt-[214px]"
        title={
          <>
            Explore{" "}
            <span className="relative whitespace-nowrap">
              other <span className="text-red">topics</span>
              <svg
                className="absolute w-full left-0 bottom-0"
                viewBox="0 0 503 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 3C12.23 5.33829 23.8222 4.56714 34.2222 4.77778C93.2781 5.97385 152.437 5 211.5 5C308.033 5 404.487 2 501 2"
                  stroke="#4EABEB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        }
        topics={[
          {
            href: "/products",
            name: "Product list",
          },
          {
            href: "/partnership/contract-manufacturing",
            name: "Contract manufacturing",
          },
          {
            href: "/contact",
            name: "Contact  Navesta",
          },
        ]}
      />
    </P1Layout>
  );
};

export default Page;
