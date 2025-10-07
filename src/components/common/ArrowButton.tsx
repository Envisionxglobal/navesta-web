import Link from "next/link";
import { FC, useMemo } from "react";

export const ArrowButton: FC<{
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  children: string;
  alt?: boolean;
  down?: boolean;
  href?: string;
}> = ({ children, className = "", disabled, onClick, alt, down, href }) => {
  const Arrow = useMemo(() => {
    return (
      <div
        className={`ml-auto w-[39px] h-[39px] md:w-[49px] md:h-[49px] flex items-center justify-center flex-shrink-0 rounded-full bg-[#F14249] ${
          down ? "rotate-90" : ""
        }`}
      >
        <svg
          width="10"
          height="18"
          className={`group-hover:scale-150 transition-transform duration-300`}
          viewBox="0 0 10 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1L9 9L0.999999 17"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }, [down]);
  const properClassName = useMemo(() => {
    const common = `group pl-[27px] active:scale-95 transition-all duration-100 py-[7px] md:py-[6px] pr-[8px] text-left disabled:opacity-60 disabled:pointer-events-none select-none rounded-full text-[14px] leading-[21px] md:text-[18px] md:leading-[27px] font-semibold flex items-center`;
    const changing = alt ? `text-red border-[2px]` : `bg-red text-gray-F0F0F0`;
    return [className, common, changing].join(" ");
  }, [alt, className]);
  if (href && href !== "") {
    return (
      <Link href={href} onClick={onClick} className={properClassName}>
        <span className="uppercase group-hover:translate-x-[5px] transition-transform flex-shrink duration-300 pr-[20px] md:pr-[30px]">
          {children}
        </span>
        {Arrow}
      </Link>
    );
  }
  return (
    <button disabled={disabled} onClick={onClick} className={properClassName}>
      <span className="uppercase group-hover:translate-x-[5px] transition-transform flex-shrink duration-300 pr-[10px] md:pr-[30px]">
        {children}
      </span>
      {Arrow}
    </button>
  );
};
