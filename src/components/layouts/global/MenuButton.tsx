import { FC } from "react";
import { motion } from "framer-motion";
export const MenuButton: FC<{ onClick: () => void; showing: boolean }> = ({
  onClick,
  showing,
}) => {
  return (
    <motion.button
      initial={{ background: "#ED1C24" }}
      animate={showing ? { background: "#33B5F1" } : { background: "#ED1C24" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      onClick={onClick}
      className="fixed z-[60] right-[20px] md:right-[64px] lg:right-[84px] min-[1140px]:hidden bottom-[14px] w-[50px] h-[50px] rounded-full bg-red"
    >
      <motion.div
        initial={{ rotate: 0, top: 17 }}
        animate={showing ? { rotate: 45, top: 24 } : { rotate: 0, top: 17 }}
        className="border-t-[2px] border-white w-[22px] left-[14px] top-[17px] h-px absolute"
      ></motion.div>
      <motion.div
        initial={{ opacity: 1 }}
        animate={showing ? { opacity: 0 } : { opacity: 1 }}
        className="border-t-[2px] border-white w-[22px] left-[14px] top-[25px]  h-px absolute"
      ></motion.div>
      <motion.div
        initial={{ rotate: 0, top: 33 }}
        animate={showing ? { rotate: -45, top: 25 } : { rotate: 0, top: 33 }}
        className="border-t-[2px] border-white w-[22px] left-[14px] top-[33px]  h-px absolute"
      ></motion.div>
    </motion.button>
  );
};
