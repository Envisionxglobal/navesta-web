import { ProductionFacilities } from "@/components/about/location-and-facilities/ProductionFacilities";
import { CTA1List } from "@/components/common/CTA1List";
import { LocationMap } from "@/components/common/LocationMap";
import { SEO } from "@/components/common/SEO";
import { P1Layout } from "@/components/layouts/P1";
import { NextPage } from "next";
import Image from "next/image";

const Page: NextPage = () => {
  return (
    <P1Layout
      smallTitle="Navesta's Operations"
      title={
        <>
          Location & <span className="text-red">Facilities</span>
        </>
      }
    >
      <SEO pageKey="about/location-and-facilities" />
      <p className="page-padding">
        Navesta is dedicated to adhering to both local and global regulatory
        agencies and requirements when it comes to its products and facilities.
        The company takes great care in following all current standards and
        staying ahead of future trends for tougher, more conservative rules and
        regulations. This is accomplished through continuous monitoring and
        updating of the company&apos;s policies and procedures, regular training for
        employees, and regular audits and inspections of the facilities and
        equipment. Additionally, Navesta works closely with regulatory agencies
        to ensure that all of its products and operations are in compliance with
        the latest guidelines and regulations. This commitment to regulatory
        compliance helps to ensure the safety and efficacy of Navesta&apos;s products
        for patients, and establishes trust in the company among healthcare
        professionals and the public.
      </p>
      <CTA1List
        className="mt-[118px] md:mt-[120px]"
        items={[
          {
            content:
              "Navesta's state-of-the-art facility in Horana, Sri Lanka, spans 40,000 square feet and is dedicated to the production of sterile dry powder injectable Beta Lactam drugs. This cutting-edge facility, located in the Millewa area of the Horana divisional council in the Kaluthara district, is the first of its kind in the country.",
            image: "/about/location-and-facilities/horana-factory.png",
            title: (
              <>
                Horana <span className="text-red">factory</span>
              </>
            ),
          },
        ]}
      />
      <LocationMap className="mt-[120px] md:mt-[125px]" />
      <section className="mt-[174px] md:mt-[180px] flex flex-col lg:flex-row lg:items-center">
        <div className="flex flex-col lg:w-[calc(100%-411px-133px)]">
          <h1 className="subtitle">
            Sri <span className="text-red">Lanka</span>
          </h1>
          <p className="mt-[24px] md:mt-[11px]">
            Navesta has established itself in Sri Lanka, utilizing the country&apos;s
            resources, location, and medical expertise to support its
            operations. The pure ecosystem of Sri Lanka, situated in the Indian
            Ocean, provides Navesta with an ideal environment. The country&apos;s
            ongoing development provides economic benefits for Navesta and gives it
            access to a skilled workforce and strategic partners.
          </p>
        </div>
        <div className="relative w-full max-w-[411px] h-[350px] md:h-[517px] lg:ml-auto mt-[40px] lg:mt-0">
          <Image
            src={"/about/location-and-facilities/sl-map.png"}
            fill
            alt="A Map"
            sizes="100%"
            quality={100}
            className="object-contain bg-gray-F0F0F0 object-center rounded-[24px]"
          />
        </div>
      </section>
      {/* <ProductionFacilities
        data={[
          {
            content: (
              <>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                eu turpis molestie, dictum est a, mattis tellus. Sed dignissim,
                metus nec fringilla accumsan, risus sem sollicitudin lacus, ut
                interdum tellus elit sed risus. Maecenas eget condimentum velit,
                sit amet feugiat lectus. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis
                tellus. Sed dignissim, metus nec fringilla accumsan, risus sem
                sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas
                eget condimentum velit, sit amet feugiat lectus. Lorem ipsum
                dolor sit amet, consectetur adipiscing elit.
                <br />
                <br />
                Etiam eu turpis molestie, dictum est a, mattis tellus. Sed
                dignissim, metus nec fringilla accumsan, risus sem sollicitudin
                lacus, ut interdum tellus elit sed risus. Maecenas eget
                condimentum velit, sit amet feugiat lectus. Lorem ipsum dolor
                sit amet, consectetur adipiscing elit. Etiam eu turpis molestie,
                dictum est a, mattis tellus. Sed dignissim, metus nec fringilla
                accumsan, risus sem sollicitudin lacus, ut interdum tellus elit
                sed risus.{" "}
              </>
            ),
            title: "Certification",
          },
          {
            content: (
              <>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                eu turpis molestie, dictum est a, mattis tellus. Sed dignissim,
                metus nec fringilla accumsan, risus sem sollicitudin lacus, ut
                interdum tellus elit sed risus. Maecenas eget condimentum velit,
                sit amet feugiat lectus. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis
                tellus. Sed dignissim, metus nec fringilla accumsan, risus sem
                sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas
                eget condimentum velit, sit amet feugiat lectus. Lorem ipsum
                dolor sit amet, consectetur adipiscing elit.
                <br />
                <br />
                Etiam eu turpis molestie, dictum est a, mattis tellus. Sed
                dignissim, metus nec fringilla accumsan, risus sem sollicitudin
                lacus, ut interdum tellus elit sed risus. Maecenas eget
                condimentum velit, sit amet feugiat lectus. Lorem ipsum dolor
                sit amet, consectetur adipiscing elit.
              </>
            ),
            title: "International standards",
          },
          {
            content: (
              <>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                eu turpis molestie, dictum est a, mattis tellus. Sed dignissim,
                metus nec fringilla accumsan, risus sem sollicitudin lacus, ut
                interdum tellus elit sed risus. Maecenas eget condimentum velit,
                sit amet feugiat lectus. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis
                tellus. Sed dignissim, metus nec fringilla accumsan, risus sem
                sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas
                eget condimentum velit, sit amet feugiat lectus. Lorem ipsum
                dolor sit amet, consectetur adipiscing elit.
              </>
            ),
            title: "Aseptic processing",
          },
          {
            content: (
              <>
                Etiam eu turpis molestie, dictum est a, mattis tellus. Sed
                dignissim, metus nec fringilla accumsan, risus sem sollicitudin
                lacus, ut interdum tellus elit sed risus. Maecenas eget
                condimentum velit, sit amet feugiat lectus. Lorem ipsum dolor
                sit amet, consectetur adipiscing elit. Etiam eu turpis molestie,
                dictum est a, mattis tellus. Sed dignissim, metus nec fringilla
                accumsan, risus sem sollicitudin lacus, ut interdum tellus elit
                sed risus.{" "}
              </>
            ),
            title: "Quality assurance",
          },
        ]}
      /> */}
    </P1Layout>
  );
};

export default Page;
