import Link from "next/link";
import { FC } from "react";

const Link1: FC<{
  name: string;
  href: string;
  link: string;
  title: string;
}> = ({ href, link, name, title }) => {
  return (
    <a href={href} className="flex flex-col text-[14px] group" title={title}>
      <span className="leading-[28px] font-medium">{name}</span>
      <span className="leading-[22px] group-hover:text-red transition-colors duration-300">
        {link}
      </span>
    </a>
  );
};

const LinkedinIcon = () => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="fill-[#4F4F4F] hover:fill-red transition-colors duration-300"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.93608 7.469H11.6501V9.319C12.1851 8.255 13.5571 7.299 15.6181 7.299C19.5691 7.299 20.5071 9.417 20.5071 13.303V20.5H16.5071V14.188C16.5071 11.975 15.9721 10.727 14.6101 10.727C12.7211 10.727 11.9361 12.072 11.9361 14.187V20.5H7.93608V7.469ZM1.07708 20.33H5.07708V7.299H1.07708V20.33ZM5.65008 3.05C5.65023 3.38528 5.58374 3.71724 5.45447 4.02659C5.3252 4.33594 5.13573 4.61651 4.89708 4.852C4.41348 5.33262 3.75889 5.60165 3.07708 5.6C2.39647 5.59954 1.74339 5.3312 1.25908 4.853C1.02129 4.61671 0.832466 4.33582 0.703424 4.02643C0.574382 3.71704 0.507659 3.38522 0.50708 3.05C0.50708 2.373 0.77708 1.725 1.26008 1.247C1.74397 0.768158 2.39732 0.499701 3.07808 0.5C3.76008 0.5 4.41408 0.769 4.89708 1.247C5.37908 1.725 5.65008 2.373 5.65008 3.05Z"
    />
  </svg>
);

const FBIcon = () => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="fill-[#4F4F4F] hover:fill-red transition-colors duration-300"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.50708 12.567C0.50708 18.533 4.84008 23.494 10.5071 24.5V15.833H7.50708V12.5H10.5071V9.833C10.5071 6.833 12.4401 5.167 15.1741 5.167C16.0401 5.167 16.9741 5.3 17.8401 5.433V8.5H16.3071C14.8401 8.5 14.5071 9.233 14.5071 10.167V12.5H17.7071L17.1741 15.833H14.5071V24.5C20.1741 23.494 24.5071 18.534 24.5071 12.567C24.5071 5.93 19.1071 0.5 12.5071 0.5C5.90708 0.5 0.50708 5.93 0.50708 12.567Z"
    />
  </svg>
);

const TwitterIcon = () => (
  <svg
    width="24"
    height="19"
    viewBox="0 0 24 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="fill-[#4F4F4F] hover:fill-red transition-colors duration-300"
  >
    <path d="M23.1501 2.43695C22.3151 2.80695 21.4181 3.05696 20.4751 3.16996C21.4481 2.58775 22.176 1.67142 22.5231 0.591955C21.6089 1.13494 20.6084 1.51715 19.5651 1.72196C18.8635 0.97282 17.9342 0.476281 16.9214 0.309429C15.9087 0.142577 14.8692 0.314746 13.9643 0.799208C13.0595 1.28367 12.3399 2.05332 11.9172 2.98866C11.4946 3.924 11.3926 4.9727 11.6271 5.97195C9.77478 5.87895 7.96272 5.3975 6.30852 4.55886C4.65431 3.72022 3.19493 2.54312 2.02509 1.10396C1.62509 1.79396 1.39509 2.59396 1.39509 3.44596C1.39465 4.21295 1.58352 4.9682 1.94497 5.64469C2.30642 6.32118 2.82925 6.89799 3.46709 7.32396C2.72737 7.30042 2.00396 7.10054 1.35709 6.74095V6.80095C1.35702 7.8767 1.72912 8.91933 2.41027 9.75195C3.09142 10.5846 4.03966 11.1559 5.09409 11.369C4.40788 11.5547 3.68843 11.582 2.99009 11.449C3.28759 12.3746 3.86709 13.184 4.64746 13.7639C5.42783 14.3438 6.37001 14.6651 7.34209 14.683C5.69193 15.9784 3.65398 16.681 1.55609 16.678C1.18447 16.6781 0.813168 16.6564 0.444092 16.613C2.57357 17.9821 5.05243 18.7088 7.58409 18.706C16.1541 18.706 20.8391 11.608 20.8391 5.45195C20.8391 5.25196 20.8341 5.04995 20.8251 4.84995C21.7364 4.19093 22.523 3.37485 23.1481 2.43995L23.1501 2.43695Z" />
  </svg>
);

export const Footer: FC = () => {
  return (
    <footer className="page-space page-padding mt-[100px] md:mt-[213px] pb-[124px] md:pb-[161.5px] text-center md:text-left relative">
      <div className="border-t border-red flex flex-col pt-[50px] md:pt-[60px]">
        <div className="flex items-center lg:flex-row flex-col md:items-start lg:items-center">
          <svg
            className="w-[99.4px] h-[88px] md:h-[109px] md:w-[123px] flex-shrink-0"
            viewBox="0 0 123 109"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M6.29542 16.5386C24.8052 64.8265 40.7609 95.3403 52.5968 105.087C59.6977 110.935 66.1023 109.343 74.1607 99.7264C81.3517 91.1466 90.3249 76.2032 99.5066 57.5208C107.417 41.4248 123.152 5.02231 122.487 4.35713C122.318 4.18943 117.62 11.727 112.047 21.1082C95.1219 49.5983 82.6518 64.8051 71.5099 70.5396C65.4905 73.637 57.0727 73.6562 51.2179 70.5857C39.2637 64.3155 23.9681 44.0619 7.00516 12.0444C3.64231 5.69537 0.722216 0.5 0.518305 0.5C0.314394 0.5 2.91342 7.7168 6.29542 16.5386ZM56.3957 36.8147C51.6685 39.2413 48.9534 44.0337 49.0774 49.7322C49.1743 54.1713 49.7691 55.4341 53.2852 58.6531C56.5218 61.6165 58.3413 62.4033 61.9598 62.4033C68.1977 62.4033 72.5024 59.9271 74.8479 54.9884C77.6498 49.0896 76.5209 43.6319 71.5516 39.0489C67.2052 35.0398 61.4934 34.1979 56.3957 36.8147Z"
              fill="#ED1C24"
            />
          </svg>
          <nav className="flex flex-col md:flex-row md:space-x-[63px] mt-[30px] lg:mt-0 lg:ml-[64px]">
            <Link href={"/news"} className="footer-link">
              Press
            </Link>
            <Link href={"/careers"} className="footer-link">
              Careers
            </Link>
            <Link href={"/contact"} className="footer-link">
              Contact
            </Link>
          </nav>
          <nav className="flex mt-[30px] lg:mt-0 md:ml-auto space-x-[46px] md:space-x-[28px] items-center">
            <a
              href={
                "https://www.linkedin.com/company/navesta-pharmaceuticals-pvt-ltd/"
              }
              target={"_blank"}
              title="Linkedin"
            >
              <LinkedinIcon />
            </a>
            <a
              href={"https://www.facebook.com/NavestaPharma"}
              target={"_blank"}
              title="Facebook"
            >
              <FBIcon />
            </a>
            {/* <a href={"/"} target={"_blank"} title="Twitter">
              <TwitterIcon />
            </a> */}
          </nav>
        </div>
        <div className="flex items-center md:items-start lg:items-end lg:flex-row flex-col mt-[49px] md:mt-[41px]">
          <nav className="flex flex-col xl:flex-row space-y-[28px] xl:space-y-0 xl:space-x-[30px]">
            <Link1
              href="mailto:info@navesta.com"
              link="info@navesta.com"
              name="Email"
              title="Mail to info@navesta.com"
            />
            <Link1
              href="tel:+942253777"
              link="+94 (34) 225-3777"
              name="Fax"
              title="Fax to +94 (34) 225-3777"
            />
            <Link1
              href="tel:+942254200"
              link="+94 (34) 225-4200"
              name="Phone"
              title="Call to +94 (34) 225-4200"
            />
          </nav>
          <nav className="flex items-center flex-wrap justify-center md:justify-start mt-[37px] lg:mt-0 lg:ml-[60px] md:left-0 left-[8px] relative">
            <Link href={"/privacy-policy"} className="footer-small-link">
              Privacy policy
            </Link>
            <Link href={"/terms-of-use"} className="footer-small-link">
              Terms of use
            </Link>
            <Link href={"/cookie-policy"} className="footer-small-link">
              Cookie policy
            </Link>
            <Link href={"/transparency"} className="footer-small-link">
              Transparency
            </Link>
            <Link href={"/contact-legal"} className="footer-small-link">
              Contact Navesta Legal
            </Link>
          </nav>
          <span className="text-[10px] leading-[22px] text-gray-828282 mt-[20px] lg:mt-0 lg:ml-auto">
            © Navesta 2023. All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
