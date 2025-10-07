import { NextPage } from "next";
import { CTA1List } from "@/components/common/CTA1List";
import { SEO } from "@/components/common/SEO";
import { ResponsibilityLayout } from "@/components/layouts/Responsibility";

const Page: NextPage = () => {
  return (
    <ResponsibilityLayout
      title={<>Programs</>}
      description="At Navesta, our commitment to corporate social responsibility is integral to who we are as a company. We have established a comprehensive CSR program aimed at making a positive impact on our employees, community, and environment. Our initiatives range from promoting workplace safety, supporting local communities, to implementing eco-friendly business practices. Through continuous monitoring and improvement, we strive to uphold our commitment to being a responsible and sustainable business."
      image="/responsibility/programs/programs.png"
    >
      <SEO pageKey="responsibility/programs" />
      <CTA1List
        className="mt-[40px] md:mt-[200px]"
        items={[
          {
            content:
              "Navesta Pharmaceuticals stands against the destruction of nature in wildlife crimes. As a Sri Lankan company, Navesta believes that the biggest valuation we have as a nation is our nature. Protection of nature is imperative to preserve our history and to ensure a continuing luscious biodiversity for our next generations. Navesta has created awareness programs around wildlife protection encouraging individuals and organizations to stand up and condemn these crimes.",
            image: "/responsibility/programs/cta-1.png",
            title: (
              <>
                <span className="text-red">Wildlife</span> protection
              </>
            ),
          },
          {
            content: (
              <>
                As an antibiotic manufacturer, Navesta understands the
                importance of antibiotics in healthcare. One of the most dire
                health issues which has arisen though, is antibiotic resistance.
                Navesta puts on continuous programs to educate the community on
                the importance of only using antibiotics when a medical
                practitioner deems it necessary to prevent resistance to the
                drug.
                <br />
                Education about health and proper use of pharmaceuticals is
                important in developing understanding in communities as to how
                to live a healthy life. Health education impacts not only
                families, but entire economies as individuals are able to
                contribute more to their communities and societies. Navesta
                believes that this is a fundamental aspect in ensuring that
                individuals enhance their livelihood for themselves personally,
                and for their communities.
              </>
            ),
            image: "/responsibility/programs/cta-2.png",
            title: (
              <>
                <span className="text-red">Antibiotics</span> awareness
              </>
            ),
          },
          {
            content:
              "One of the greatest attributions to our success is the growth and development of the community in which we're present. Navesta continually reinvests our time and resources into our surrounding communities to provide opportunity for the people and to enhance the livelihood of the community overall.",
            image: "/responsibility/programs/cta-3.png",
            title: (
              <>
                <span className="text-red">Community</span> developers
              </>
            ),
          },
          {
            content:
              "Our employees are our most valuable asset. Through this belief, Navesta continually works hard to give back to its employees through continual training programs to increase their knowledge, creating a safe working environment and assisting in the development and enhancement of each and every employee's livelihood. Navesta believes in ensuring that our employees continually learn, develop, and grow. Different internal initiatives are continually available for the staff to learn new skills, give back to the community, and achieve different personal goals.",
            image: "/responsibility/programs/cta-4.png",
            title: (
              <>
                <span className="text-red">Personal</span> development
              </>
            ),
          },
          {
            title: (
              <>
                <span className="text-red">Yala</span> Leopard Center
              </>
            ),
            image: "/responsibility/programs/yala-center.jpg",
            content:
              "Yala leopard center, set up at the Dr. Ravi Samarasinghe memorial hall at the Yala national park and handed over to the Department of Wildlife conservation on the 26th June 2020, was fully funded by Navesta Pharmaceuticals as part of our quest towards protection of nature and our wildlife.",
            link: "https://www.yalaleoparddiary.com/projects/yala-leopard-center",
          },
        ]}
      />
    </ResponsibilityLayout>
  );
};

export default Page;
