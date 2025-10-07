import { useScroll, motion, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export const ScrollTopButton = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const [sy, setSy] = useState({ v: 0, p: 0 });
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setSy((ov) => ({ ...ov, p: latest }));
  });
  useMotionValueEvent(scrollY, "change", (latest) => {
    setSy((ov) => ({ ...ov, v: latest }));
  });
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={sy.v > 500 ? { scale: 1 } : { scale: 0 }}
      whileTap={{ scale: 0.9 }}
      onClick={scrollTop}
      className="outline-none fixed w-[55px] group h-[55px] active:scale-95 left-[20px] md:left-[64px] lg:left-[80px] xl:w-[77px] xl:h-[77px] z-50 bottom-[14px] rounded-full"
    >
      <div className="group-hover:visible px-[8px] py-[2px] bg-blue text-white rounded-[5px] group-hover:opacity-100 md:invisible md:opacity-0 transition-all duration-300 w-max absolute bottom-full left-1/2 -translate-x-1/2 mb-[4px] md:mb-[10px] text-[12px]  md:text-[14px] font-semibold">
        Scroll Top
      </div>
      <motion.div
        style={{
          background: `conic-gradient(#33B5F160 ${
            sy.p * 360
          }deg,transparent 0deg)`,
        }}
        className="w-full h-full  rounded-full flex items-center justify-center"
      >
        <div className="w-[90%] h-[90%] bg-blue rounded-full flex items-center justify-center">
          <svg
            width="18"
            height="10"
            viewBox="0 0 18 10"
            className="rotate-180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17 1L9 9L1 0.999999"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>
    </motion.button>
  );
};
