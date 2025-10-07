import Link from "next/link";
import { useRouter } from "next/router";
import { FC } from "react";
import { Bg } from "./Bg";
import { HEADER_LINKS } from "./Header";
import { motion } from "framer-motion";

export const Menu: FC<{ showing: boolean }> = ({ showing }) => {
  const { pathname } = useRouter();
  return (
    <motion.div
      initial={{ opacity: 0, y: "100%", scale: 0, rotateZ: -90 }}
      animate={
        showing
          ? { opacity: 1, y: "0%", scale: 1, rotateZ: 0 }
          : { opacity: 0, y: "100%", scale: 0, rotateZ: -90 }
      }
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="w-full h-screen page-padding py-[17px] xl:hidden fixed left-0 top-0 z-50 border-[4px] border-red bg-white flex flex-col"
    >
      {showing ? <Bg className="w-full h-full absolute left-0 top-0" /> : ""}
      <svg
        className="relative"
        width="83"
        height="73"
        viewBox="0 0 83 73"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M4.22256 10.8409C16.7198 43.4799 27.4926 64.105 35.4838 70.6932C40.2781 74.6462 44.6023 73.5697 50.0431 67.0697C54.8982 61.2704 60.9567 51.1698 67.1558 38.5418C72.497 27.6621 83.1208 3.05675 82.6712 2.60714C82.5571 2.49378 79.3853 7.58862 75.6224 13.9296C64.1954 33.1868 55.776 43.4655 48.2533 47.3416C44.1893 49.4352 38.5058 49.4481 34.5528 47.3728C26.4817 43.1346 16.1546 29.4446 4.70175 7.80316C2.43126 3.51169 0.459706 0 0.322032 0C0.184357 0 1.93914 4.87802 4.22256 10.8409ZM38.0487 24.5461C34.8571 26.1863 33.0239 29.4256 33.1076 33.2773C33.173 36.2778 33.5746 37.1314 35.9486 39.3072C38.1339 41.3102 39.3623 41.842 41.8054 41.842C46.0171 41.842 48.9235 40.1683 50.5071 36.8301C52.3988 32.8429 51.6366 29.154 48.2815 26.0562C45.3469 23.3463 41.4905 22.7773 38.0487 24.5461Z"
          fill="#ED1C24"
        />
      </svg>
      <div className="flex flex-col h-[calc(100%-150px)] mt-[50px] overflow-auto items-start relative">
        {Object.entries(HEADER_LINKS).map(([title, href], i) => (
          <Link
            key={i}
            href={href}
            className={`menu-link ${pathname.includes(href) ? "active" : ""}`}
          >
            {title}
          </Link>
        ))}
        <Link href={"/contact"} className="header-button mt-[6px]">
          Contact Us
        </Link>
      </div>
    </motion.div>
  );
};
