import { IMAGE_URL } from "@/cms";
import { ImageProps, SEOData } from "types";

export const seo: { [key: string]: (props?: any) => SEOData } = {
  home: () => ({
    title: "Navesta - Affordable, Quality Pharmaceuticals for Everyone",
    description:
      "At Navesta, we believe that every human deserves access to affordable and quality pharmaceuticals. Join us in our mission to empower people worldwide with sustainable solutions.",
    keywords:
      "Navesta, pharmaceuticals, affordable, quality, sustainable solutions, empowering, worldwide, access",
    ogPathname: "",
  }),
  about: () => ({
    title:
      "About | Improving Lives Through Affordable, Quality Pharmaceuticals",
    description:
      "Learn about Navesta, a leading international team of strategists, pharmacists, and technical personnel committed to improving lives through affordable and quality pharmaceuticals.",
    keywords:
      "About Navesta, international team, strategists, pharmacists, technical personnel, improving lives, affordable, quality, pharmaceuticals",
    ogPathname: "about",
  }),
  products: () => ({
    title: "Products | Navesta's Wide Range of Quality Pharmaceutical Products",
    description:
      "Discover Navesta's wide range of quality pharmaceutical products, designed to meet the needs of people worldwide. Find the right solution for you.",
    keywords:
      "Navesta, pharmaceutical products, quality, worldwide, needs, solutions, find, right",
    ogPathname: "products",
  }),
  industries: () => ({
    title:
      "Industries | Navesta Serves a Range of Industries with Affordable, Quality Pharmaceuticals",
    description:
      "Navesta serves a range of industries with affordable and quality pharmaceuticals, providing sustainable solutions for people worldwide.",
    keywords:
      "Navesta, industries, affordable, quality, pharmaceuticals, sustainable solutions, worldwide",
    ogPathname: "industries",
  }),
  partnership: () => ({
    title:
      "Partnership | Partner with Navesta for Affordable, Quality Pharmaceuticals",
    description:
      "Partner with Navesta to bring affordable and quality pharmaceuticals to people worldwide. Join us in our mission to empower lives with sustainable solutions.",
    keywords:
      "Navesta, partnership, affordable, quality, pharmaceuticals, worldwide, mission, empower, sustainable solutions",
    ogPathname: "partnership",
  }),
  responsibility: () => ({
    title:
      "Responsibility | Navesta's Commitment to Social Responsibility and Sustainability",
    description:
      "Learn about Navesta's commitment to social responsibility and sustainability, as we work to improve lives through affordable and quality pharmaceuticals.",
    keywords:
      "Navesta, social responsibility, sustainability, work, improve, lives, affordable, quality, pharmaceuticals",
    ogPathname: "responsibility",
  }),
  "responsibility/programs": () => ({
    title: "Programs | Navesta Corporate Social Responsibility Program",
    description:
      "At Navesta, our CSR program is at the core of who we are as a company. Our initiatives range from promoting workplace safety to supporting local communities and implementing eco-friendly practices. Join us in making a positive impact.",
    keywords:
      "Navesta, CSR, corporate social responsibility, workplace safety, local communities, eco-friendly, positive impact, sustainable business",
    ogPathname: "responsibility/programs",
  }),
  "responsibility/health-and-safety": () => ({
    title: "Navesta | Navesta Prioritizing Health & Safety",
    description:
      "Navesta prioritizes the health and safety of its employees, community, environment, and stakeholders. We aim to provide a safe and healthy workplace and educate employees on maintaining safety. Join us in promoting health and safety.",
    keywords:
      "Navesta, health and safety, workplace, employees, community, environment, stakeholders, safe, healthy, education, promoting",
    ogPathname: "responsibility/health-and-safety",
  }),
  "responsibility/sustainability": () => ({
    title: "Navesta | Navesta Committed to Sustainability",
    description:
      "Navesta is dedicated to protecting the environment and promoting sustainability in all aspects of our business operations. Join us in preserving the health of the planet and future generations.",
    keywords:
      "Navesta, sustainability, environment, eco-friendly, carbon footprint, preserving, health, planet, future generations, committed",
    ogPathname: "responsibility/sustainability",
  }),
  contact: () => ({
    title: "Contact Us | Contact Us for Affordable, Quality Pharmaceuticals",
    description:
      "Get in touch with Navesta to learn more about our affordable and quality pharmaceuticals, or to ask any questions. We're here to help.",
    keywords:
      "Navesta, contact us, affordable, quality, pharmaceuticals, questions, help",
    ogPathname: "contact",
  }),
  "about/corporate-governance": () => ({
    title:
      "Corporate Governance | Navesta's Strong Commitment to Corporate Governance",
    description:
      "Learn about Navesta's strong commitment to corporate governance, as we work to improve lives through affordable and quality pharmaceuticals.",
    keywords:
      "Navesta, corporate governance, commitment, work, improve, lives, affordable, quality, pharmaceuticals",
    ogPathname: "about/corporate-governance",
  }),
  "about/location-and-facilities": () => ({
    title:
      "Location & Facilities | Navesta's State-of-the-Art Locations and Facilities",
    description:
      "Discover Navesta's state-of-the-art locations and facilities, designed to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, locations, facilities, state-of-the-art, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: "about/location-and-facilities",
  }),
  "about/production-capabilities": () => ({
    title:
      "Production Capabilities | Navesta's Cutting-Edge Production Capabilities for Affordable, Quality Pharmaceuticals",
    description:
      "Explore Navesta's cutting-edge production capabilities, designed to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, production capabilities, cutting-edge, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: "about/production-capabilities",
  }),
  "about/operating-standards": () => ({
    title:
      "Operating Standards | Navesta's High Operating Standards for Affordable, Quality Pharmaceuticals",
    description:
      "Discover Navesta's high operating standards, as we strive to provide affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, operating standards, high, affordable, quality, pharmaceuticals, worldwide, strive, provide",
    ogPathname: "about/operating-standards",
  }),
  "industries/government": () => ({
    title:
      "Government | Navesta Serves the Government Sector with Affordable, Quality Pharmaceuticals",
    description:
      "Navesta serves the government sector with affordable and quality pharmaceuticals, providing sustainable solutions for the people.",
    keywords:
      "Navesta, government sector, affordable, quality, pharmaceuticals, sustainable solutions, people",
    ogPathname: "industries/government",
  }),
  "industries/private-sector": () => ({
    title:
      "Private Sector | Navesta Serves the Private Sector with Affordable, Quality Pharmaceuticals",
    description:
      "Navesta serves the private sector with affordable and quality pharmaceuticals, providing sustainable solutions for the people.",
    keywords:
      "Navesta, private sector, affordable, quality, pharmaceuticals, sustainable solutions, people",
    ogPathname: "industries/private-sector",
  }),
  "industries/ngo": () => ({
    title: "NGO | Navesta Serves NGOs with Affordable, Quality Pharmaceuticals",
    description:
      "Navesta serves NGOs with affordable and quality pharmaceuticals, providing sustainable solutions for the people.",
    keywords:
      "Navesta, NGOs, affordable, quality, pharmaceuticals, sustainable solutions, people",
    ogPathname: "industries/non-governmental-organizations",
  }),
  "partnership/contract-manufacturing": () => ({
    title:
      "Contract Manufacturing | Navesta's Contract Manufacturing Services for Streamlined Drug Production",
    description:
      "Optimize and streamline drug production with Navesta's contract manufacturing services. Join us in our mission to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, contract manufacturing, services, drug production, optimize, streamline, mission, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: "partnership/contract-manufacturing",
  }),
  news: () => ({
    title: "Press | Stay Up-to-Date with Navesta's Latest News and Insights",
    description:
      "Stay up-to-date with Navesta's latest news and insights, as we work to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, latest news, insights, work, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: "news",
  }),
  careers: () => ({
    title:
      "Join the Navesta Team and Make a Difference with Affordable, Quality Pharmaceuticals",
    description:
      "Join the Navesta team and make a difference in the world by bringing affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, careers, team, make a difference, world, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: "careers",
  }),
  "privacy-policy": () => ({
    title:
      "Privacy Policy | Navesta's Privacy Policy for Affordable, Quality Pharmaceuticals",
    description:
      "Learn about Navesta's privacy policy, as we strive to bring affordable and quality pharmaceuticals to people while protecting their personal information.",
    keywords:
      "Navesta, privacy policy, strive, affordable, quality, pharmaceuticals, people, protecting, personal information",
    ogPathname: "privacy-policy",
  }),
  "terms-of-use": () => ({
    title:
      "Terms of Use | Navesta's Terms of Use for Affordable, Quality Pharmaceuticals",
    description:
      "Learn about Navesta's terms of use, as we work to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, terms of use, work, affordable, quality, pharmaceuticals, people, worldwide",
    ogPathname: "terms-of-use",
  }),
  "cookie-policy": () => ({
    title:
      "Cookie Policy | Navesta's Cookie Policy for Affordable, Quality Pharmaceuticals",
    description:
      "Learn about Navesta's cookie policy, as we work to bring affordable and quality pharmaceuticals to people worldwide while ensuring their privacy and security.",
    keywords:
      "Navesta, cookie policy, work, affordable, quality, pharmaceuticals, people, worldwide, privacy, security",
    ogPathname: "cookie-policy",
  }),
  transparency: () => ({
    title:
      "Transparency | Navesta's Commitment to Transparency in Affordable, Quality Pharmaceuticals",
    description:
      "Discover Navesta's commitment to transparency, as we work to bring affordable and quality pharmaceuticals to people worldwide.",
    keywords:
      "Navesta, transparency, commitment, work, affordable, quality, pharmaceuticals, people, worldwide",
    ogPathname: "transparency",
  }),
  "contact-legal": () => ({
    title:
      "Navesta Legal | Get in Touch with Navesta Legal for Affordable, Quality Pharmaceuticals",
    description:
      "Get in touch with Navesta Legal for any legal inquiries or questions related to our affordable and quality pharmaceuticals. We're here to help.",
    keywords:
      "Navesta Legal, contact, legal inquiries, questions, affordable, quality, pharmaceuticals, help",
    ogPathname: "contact-legal",
  }),

  product: ({
    brand_name,
    generic_name,
    slug,
    image,
  }: {
    brand_name: string;
    generic_name: string;
    slug: string;
    image: ImageProps;
  }) => ({
    title: `${brand_name} - ${generic_name} | Navesta's Wide Range of Quality Pharmaceutical Products`,
    description:
      "Discover Navesta's wide range of quality pharmaceutical products, designed to meet the needs of people worldwide. Find the right solution for you.",
    keywords:
      "Navesta, pharmaceutical products, quality, worldwide, needs, solutions, find, right",
    ogPathname: `products/view/${slug}`,
    ogImage: IMAGE_URL(image),
  }),
  "news-article": ({
    description,
    slug,
    title,
    image,
  }: {
    title: string;
    description: string;
    slug: string;
    image: ImageProps;
  }) => ({
    title: `${title} | Press | Stay Up-to-Date with Navesta's Latest News and Insights`,
    description,
    keywords:
      "Navesta, latest news, insights, work, affordable, quality, pharmaceuticals, worldwide",
    ogPathname: `news/${slug}`,
    ogImage: IMAGE_URL(image),
  }),
};

export const DEFAULT_SEO_DATA: SEOData = {
  title: "Navesta - Affordable, Quality Pharmaceuticals for Everyone",
  description:
    "At Navesta, we believe that every human deserves access to affordable and quality pharmaceuticals. Join us in our mission to empower people worldwide with sustainable solutions.",
  keywords:
    "Navesta, pharmaceuticals, affordable, quality, sustainable solutions, empowering, worldwide, access",
  ogPathname: "/",
  ogImage: "/intro-poster.png",
};
