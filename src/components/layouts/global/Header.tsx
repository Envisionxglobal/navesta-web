import { FC } from "react";
import logo from "@/assets/logo.gif";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
export const HEADER_LINKS = {
  About: "/about",
  Products: "/products",
  Industries: "/industries",
  Partnership: "/partnership",
  CSR: "/responsibility",
};

const Navigation: FC = () => {
  const router = useRouter();
  return (
    <nav className="bg-white rounded-full pl-[37px] pr-[17px] py-[11px] hidden min-[1140px]:flex items-center space-x-5 xl:space-x-[32px] border-[2px] border-blue">
      {Object.entries(HEADER_LINKS).map(([title, href]) => (
        <Link
          key={title}
          href={href}
          className={`header-link ${
            router.pathname.includes(href) ? "active" : ""
          }`}
          //   title={`Visit ${title}`}
        >
          {title}
        </Link>
      ))}
      <Link href={"/contact"} className="header-button whitespace-nowrap">
        Contact Us{" "}
      </Link>
    </nav>
  );
};

export const Header: FC = () => {
  return (
    <header className="page-space page-padding flex items-center justify-between space-x-5 md:pt-[19px] z-10 w-full relative">
      <Link href={"/"} title="Go Home" className="flex-shrink-0">
        <Image
          quality={100}
          priority
          src={logo}
          alt="Navesta Logo"
          className="w-[124px] h-[68px] md:w-[166px] md:h-[91px] object-contain object-center hidden-image"
        />
      </Link>
      <Navigation />
    </header>
  );
};
